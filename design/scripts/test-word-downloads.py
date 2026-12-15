#!/usr/bin/env python3
"""Run a deployed LegalBreeze Word review and verify both downloads."""
import argparse
import base64
import io
import json
import os
from pathlib import Path
import re
import sys
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from uuid import UUID
import xml.etree.ElementTree as ET
from zipfile import BadZipFile, ZipFile

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
DOCUMENT = "word/document.xml"
DOWNLOADS = ("contract-redline.docx", "owner-memo.docx")
CITATION = re.compile(r"\[([AEP][1-9][0-9]*)\]")
SOURCE_HEADING = re.compile(r"^\[([AEP][1-9][0-9]*)\] (.+)$")
CONTRACT_SOURCE = re.compile(r"Original contract, body paragraph ([1-9][0-9]*)(?:, excerpt for edit [1-9][0-9]*)?")
DEFAULT_MANDATE = (
    "Review the full CMAR contract for commercially reasonable terms from the Navajo Housing Authority "
    "owner perspective. Make targeted tracked revisions. In a separate cited memo, explain the proposed "
    "edits and owner trade-offs. Address Navajo Nation governing law and forum, sovereign immunity, "
    "and potential Arizona-law applicability without assuming a waiver or Arizona jurisdiction. "
    "Cite the relevant contract paragraphs and supplied authorities where applicable."
)


class SmokeTestError(Exception):
    pass


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def require(condition, message):
    if not condition:
        raise SmokeTestError(message)


def request_id(headers):
    try:
        return str(UUID(headers.get("X-Request-Id", "")))
    except ValueError:
        return "unavailable"


def submit(endpoint, token, document, authorities, timeout):
    url = urlsplit(endpoint)
    local_http = url.scheme == "http" and url.hostname in {"localhost", "127.0.0.1", "::1"}
    require((url.scheme == "https" or local_http) and url.hostname
            and not (url.username or url.password or url.query or url.fragment),
            "Use the HTTPS Word endpoint, or a loopback HTTP endpoint for local testing.")
    payload = {
        "documentBase64": base64.b64encode(document).decode("ascii"),
        "instructions": DEFAULT_MANDATE,
        "authorities": authorities,
    }
    request = Request(endpoint, method="POST", data=json.dumps(payload).encode("utf-8"), headers={
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
        "Accept": "application/zip",
    })
    try:
        with build_opener(NoRedirect()).open(request, timeout=timeout) as response:
            trace = request_id(response.headers)
            require(trace != "unavailable", "The Word endpoint did not return a valid X-Request-Id.")
            print(f"Request ID {trace}", flush=True)
            require(response.status == 200 and response.headers.get_content_type() == "application/zip",
                    "The Word endpoint did not return an HTTP 200 ZIP attachment.")
            limit = 24 * 1024 * 1024
            body = response.read(limit + 1)
            require(len(body) <= limit, "The Word download exceeded the smoke-test response limit.")
            return body
    except HTTPError as error:
        trace = request_id(error.headers)
        error.close()
        raise SmokeTestError(f"Word endpoint returned HTTP {error.code}. Request ID {trace}.") from None
    except (URLError, TimeoutError):
        raise SmokeTestError("Could not complete the request. Check endpoint access and timeouts.") from None


def validated_archive(data, label):
    archive = ZipFile(io.BytesIO(data))
    names = archive.namelist()
    if (len(names) != len(set(names)) or len(names) > 1000
            or sum(member.file_size for member in archive.infolist()) > 40 * 1024 * 1024
            or archive.testzip() is not None):
        archive.close()
        raise SmokeTestError(f"{label} failed the ZIP integrity or size check.")
    return archive


def text(node, new_revisions=frozenset(), reject=False):
    """Project Word text with the newly generated revisions accepted or rejected."""
    if node.tag in {W + "ins", W + "del"}:
        is_new = (node.tag, node.get(W + "id")) in new_revisions
        if node.tag == W + "ins" and reject and is_new:
            return ""
        if node.tag == W + "del":
            return "".join(item.text or "" for item in node.iter(W + "delText")) if reject and is_new else ""
    if node.tag == W + "t":
        return node.text or ""
    if node.tag in {W + "br", W + "cr", W + "tab"}:
        return "\t" if node.tag == W + "tab" else "\n"
    return "".join(text(child, new_revisions, reject) for child in node)


def revisions(root):
    return [(node.tag, node.get(W + "id")) for node in root.iter()
            if node.tag in {W + "ins", W + "del"}]


def document_root(archive):
    require({"[Content_Types].xml", "_rels/.rels", DOCUMENT} <= set(archive.namelist()),
            "A .docx package is missing required Word parts.")
    root = ET.fromstring(archive.read(DOCUMENT))
    require(root.tag == W + "document" and root.find(W + "body") is not None,
            "A download did not contain a Word document body.")
    return root


def check_redline(source, redline):
    with validated_archive(source, "Source DOCX") as original, validated_archive(redline, "Redline DOCX") as output:
        names = set(original.namelist())
        require(names == set(output.namelist()) and all(
            original.read(name) == output.read(name) for name in names - {DOCUMENT}
        ), "The tracked export changed Word package parts outside the document body file.")
        original_root, redline_root = document_root(original), document_root(output)

    old_revisions, output_revisions = set(revisions(original_root)), revisions(redline_root)
    require(old_revisions <= set(output_revisions), "The redline lost an existing revision.")
    fresh = [revision for revision in output_revisions if revision not in old_revisions]
    new_ids = [identifier for _, identifier in fresh]
    old_ids = {identifier for _, identifier in old_revisions}
    require(any(tag == W + "del" for tag, _ in fresh)
            and all(identifier and identifier.isdecimal() and identifier not in old_ids for identifier in new_ids)
            and len(new_ids) == len(set(new_ids)), "Expected new tracked revisions with unique numeric IDs.")

    original_text = [text(p) for p in original_root.iter(W + "p")]
    new_revisions = frozenset(fresh)
    rejected = [text(p, new_revisions, reject=True) for p in redline_root.iter(W + "p")]
    accepted = [text(p) for p in redline_root.iter(W + "p")]
    require(rejected == original_text, "Rejecting the new tracked revisions did not restore the source paragraph text.")
    require(accepted != original_text, "Accepting the revisions did not change the contract text.")
    citation_text = ["".join(node.text or "" for node in p.iter(W + "t")) for p in original_root.iter(W + "p")]
    return citation_text, len(fresh)


def normalize(value):
    return " ".join(value.split())


def check_memo(memo, contract, authorities):
    with validated_archive(memo, "Owner memo DOCX") as archive:
        root = document_root(archive)
        paragraphs = [text(p) for p in root.iter(W + "p")]
        relationship_path = "word/_rels/document.xml.rels"
        links = {}
        if relationship_path in archive.namelist():
            links = {rel.get("Id"): rel.get("Target") for rel in ET.fromstring(archive.read(relationship_path))
                     if rel.get("TargetMode") == "External" and (rel.get("Type") or "").endswith("/hyperlink")}
        linked_urls = {links.get(link.get(R + "id")) for link in root.iter(W + "hyperlink")}

    require("Sources" in paragraphs, "The owner memo has no source appendix.")
    appendix = len(paragraphs) - 1 - paragraphs[::-1].index("Sources")
    cited = set(CITATION.findall("\n".join(paragraphs[:appendix])))
    entries = {}
    for i in range(appendix + 1, len(paragraphs)):
        heading = SOURCE_HEADING.fullmatch(paragraphs[i])
        if heading:
            identifier, label = heading.groups()
            require(identifier not in entries and i + 1 < len(paragraphs), "Duplicate or incomplete source entry.")
            excerpt = normalize(paragraphs[i + 1])
            require(excerpt and not SOURCE_HEADING.fullmatch(paragraphs[i + 1]), "Missing cited source excerpt.")
            entries[identifier] = (label, excerpt)

    require(bool(cited) and cited == entries.keys(), "Memo citations and source appendix entries do not match.")
    for identifier, (label, excerpt) in entries.items():
        if identifier.startswith("A"):
            index = int(identifier[1:]) - 1
            require(index < len(authorities), f"Citation {identifier} was not supplied in the request.")
            authority = authorities[index]
            require(label == authority["label"] and excerpt == normalize(authority["text"]),
                    f"Citation {identifier} does not match the supplied authority.")
            if authority.get("url"):
                require(authority["url"] in linked_urls, f"Citation {identifier} is missing its supplied hyperlink.")
        else:
            match = CONTRACT_SOURCE.fullmatch(label)
            require(match is not None, f"Citation {identifier} has no contract paragraph reference.")
            number = int(match[1])
            require(number <= len(contract) and excerpt in normalize(contract[number - 1]),
                    f"Citation {identifier} does not match its original contract paragraph.")
    if authorities:
        require(any(identifier.startswith("A") for identifier in cited), "The memo did not cite any supplied authority.")
    return len(cited)


def verify(source, archive_bytes, authorities):
    with validated_archive(archive_bytes, "Word download") as archive:
        require(set(archive.namelist()) == set(DOWNLOADS), "The ZIP did not contain exactly the two expected Word files.")
        redline, memo = (archive.read(name) for name in DOWNLOADS)
    original_text, revision_count = check_redline(source, redline)
    citation_count = check_memo(memo, original_text, authorities)
    return redline, memo, len(original_text), revision_count, citation_count


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("contract", type=Path, help="Path to the full CMAR .docx kept outside the repository")
    parser.add_argument("--endpoint", default="https://dev.legalbreeze.com/api/workflows/word")
    parser.add_argument("--authorities", type=Path, help="Optional JSON array of approved authority excerpts")
    parser.add_argument("--out", type=Path, required=True, help="New directory for the verified downloads")
    parser.add_argument("--timeout", type=int, default=600, help="HTTP wait in seconds (default 600)")
    args = parser.parse_args()
    try:
        token = os.environ.get("LEGALBREEZE_WORKFLOW_TOKEN", "").strip()
        require(bool(token) and "\r" not in token and "\n" not in token,
                "Set LEGALBREEZE_WORKFLOW_TOKEN to the dev endpoint's bearer credential.")
        require(args.timeout > 0 and not args.out.exists() and args.out.parent.is_dir(),
                "Use a positive timeout and a new output directory inside an existing parent.")
        require(args.contract.suffix.lower() == ".docx" and args.contract.stat().st_size <= 8 * 1024 * 1024,
                "Supply the source .docx file, up to 8 MiB.")
        source = args.contract.read_bytes()
        with validated_archive(source, "Source DOCX") as original:
            require(next(document_root(original).iter(W + "p"), None) is not None, "The source Word file contains no paragraphs.")
        authorities = json.loads(args.authorities.read_text(encoding="utf-8")) if args.authorities else []
        require(isinstance(authorities, list) and len(authorities) <= 10
                and all(isinstance(item, dict) and all(
                    isinstance(item.get(field), str) and item[field].strip() for field in ("label", "text")
                ) for item in authorities), "Authorities must be a JSON array of up to ten labeled excerpts.")
        archive = submit(args.endpoint, token, source, authorities, args.timeout)
        redline, memo, paragraphs, revision_count, citation_count = verify(source, archive, authorities)
        args.out.mkdir(mode=0o700)
        for name, data in zip(DOWNLOADS, (redline, memo)):
            (args.out / name).write_bytes(data)
        print(f"PASS: {paragraphs} paragraph texts restored on rejection, {revision_count} new Word revision markers, "
              f"and {citation_count} matching memo citations.")
        print(f"Saved {DOWNLOADS[0]} and {DOWNLOADS[1]} in {args.out}")
    except (SmokeTestError, OSError, ValueError, BadZipFile, ET.ParseError) as error:
        message = str(error) if isinstance(error, SmokeTestError) else "A local input or downloaded package could not be read or saved."
        print(f"FAIL: {message}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
