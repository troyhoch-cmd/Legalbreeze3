"""Read or export Word documents without extracting the source archive to disk."""
import base64
import copy
import io
import json
import sys
import xml.dom.minidom as dom
from xml.parsers.expat import ExpatError
import xml.etree.ElementTree as ET
import zipfile

W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
XML = "http://www.w3.org/XML/1998/namespace"
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PACKAGE_REL = "http://schemas.openxmlformats.org/package/2006/relationships"
DOCUMENT = "word/document.xml"
MAX_UNCOMPRESSED = 32 * 1024 * 1024


def parse_xml(raw):
    raw.decode("utf-8")
    if b"\x00" in raw or b"<!DOCTYPE" in raw or b"<!ENTITY" in raw:
        raise ValueError("The file contains unsupported XML.")
    return dom.parseString(raw)


def element(node, name, **attrs):
    doc = node if node.nodeType == node.DOCUMENT_NODE else node.ownerDocument
    result = doc.createElementNS(W, f"w:{name}")
    for key, value in attrs.items():
        result.setAttributeNS(W, f"w:{key}", str(value))
    return result


def text_element(node, name, value):
    result = element(node, name)
    result.setAttributeNS(XML, "xml:space", "preserve")
    result.appendChild(node.ownerDocument.createTextNode(value))
    return result


def is_tag(node, name):
    return node.nodeType == node.ELEMENT_NODE and node.namespaceURI == W and node.localName == name


def nodes(parent):
    return [child for child in parent.childNodes if child.nodeType == child.ELEMENT_NODE]


def contents(node):
    return "".join(child.data for child in node.childNodes if child.nodeType == child.TEXT_NODE)


def run_content(run):
    return "".join(contents(child) for child in nodes(run) if is_tag(child, "t"))


def editable_runs(p):
    runs = []
    for child in nodes(p):
        if is_tag(child, "pPr"):
            continue
        if not is_tag(child, "r") or any(item.localName not in ("rPr", "t") or item.namespaceURI != W for item in nodes(child)):
            return None
        runs.append(child)
    return runs


def visible_text(p):
    return "".join(contents(t) for t in p.getElementsByTagNameNS(W, "t"))


def package(raw):
    source = zipfile.ZipFile(io.BytesIO(base64.b64decode(raw, validate=True)))
    parts = source.infolist()
    if (len(parts) > 1000 or sum(part.file_size for part in parts) > MAX_UNCOMPRESSED
            or len(source.namelist()) != len(set(source.namelist()))
            or any("vbaproject" in part.filename.lower() or part.filename.startswith("_xmlsignatures/") for part in parts)):
        raise ValueError("The DOCX exceeds package limits or contains macros or signatures.")
    types = parse_xml(source.read("[Content_Types].xml"))
    if not any(item.getAttribute("PartName") == "/word/document.xml"
               and item.getAttribute("ContentType") == "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"
               for item in types.documentElement.childNodes if item.nodeType == item.ELEMENT_NODE):
        raise ValueError("Upload a standard .docx document.")
    return source


def copy_run(run, value, deleted=False):
    clone = run.cloneNode(False)
    props = next((child for child in nodes(run) if is_tag(child, "rPr")), None)
    if props:
        clone.appendChild(props.cloneNode(True))
    clone.appendChild(text_element(run, "delText" if deleted else "t", value))
    return clone


def redact_paragraph(p, edits, next_id):
    runs = editable_runs(p)
    if runs is None:
        raise ValueError("A proposed edit crosses unsupported Word markup.")
    text = "".join(run_content(run) for run in runs)
    spans = []
    for edit in edits:
        original = edit["original"]
        start = text.find(original)
        if start < 0 or text.find(original, start + 1) >= 0:
            raise ValueError("A proposed edit does not uniquely identify text in its paragraph.")
        spans.append((start, start + len(original), edit["replacement"]))
    spans.sort()
    if any(spans[i - 1][1] > spans[i][0] for i in range(1, len(spans))):
        raise ValueError("Proposed edits overlap in a paragraph.")

    positions = []
    cursor = 0
    for run in runs:
        value = run_content(run)
        positions.append((cursor, cursor + len(value), value, run))
        cursor += len(value)

    def slice_runs(container, left, right, deleted=False):
        for start, end, value, run in positions:
            if start < right and end > left and value:
                fragment = (run.cloneNode(True) if not deleted and left <= start and right >= end
                            else copy_run(run, value[max(0, left - start):min(end, right) - start], deleted))
                container.appendChild(fragment)

    for run in runs:
        p.removeChild(run)
    cursor = 0
    for start, end, replacement in spans:
        slice_runs(p, cursor, start)
        deletion = element(p, "del", id=next_id, author="LegalBreeze")
        next_id += 1
        p.appendChild(deletion)
        slice_runs(deletion, start, end, True)
        if replacement:
            insertion = element(p, "ins", id=next_id, author="LegalBreeze")
            next_id += 1
            p.appendChild(insertion)
            style = next(run for left, right, _, run in positions if left <= start < right)
            insertion.appendChild(copy_run(style, replacement))
        cursor = end
    slice_runs(p, cursor, len(text))
    return next_id


def tracked(source, doc, paragraphs, edits):
    grouped = {}
    for edit in edits:
        grouped.setdefault(edit["paragraphId"], []).append(edit)
    ids = [n.getAttributeNS(W, "id") for n in doc.getElementsByTagName("*")]
    next_id = max((int(value) for value in ids if value.isdecimal()), default=0) + 1
    for number, paragraph_edits in grouped.items():
        if not 1 <= number <= len(paragraphs):
            raise ValueError("The edit references an unknown paragraph.")
        next_id = redact_paragraph(paragraphs[number - 1], paragraph_edits, next_id)
    result = io.BytesIO()
    with zipfile.ZipFile(result, "w", zipfile.ZIP_DEFLATED) as out:
        for part in source.infolist():
            data = doc.toxml(encoding="utf-8") if part.filename == DOCUMENT else source.read(part)
            out.writestr(copy.copy(part), data)
    return result.getvalue()


def memo_docx(memo):
    ET.register_namespace("w", W)
    ET.register_namespace("r", REL)
    def sub(node, name, **attrs):
        return ET.SubElement(node, f"{{{W}}}{name}", {f"{{{W}}}{key}": str(value) for key, value in attrs.items()})

    root = ET.Element(f"{{{W}}}document")
    body = sub(root, "body")
    links = ET.Element("Relationships", xmlns=PACKAGE_REL)

    def paragraph(value, size=22, bold=False, url=None):
        p = sub(body, "p")
        sub(sub(p, "pPr"), "spacing", after=140)
        parent = p
        if url:
            link_id = f"rId{len(links) + 1}"
            ET.SubElement(links, "Relationship", {
                "Id": link_id, "Type": f"{REL}/hyperlink", "Target": url, "TargetMode": "External",
            })
            parent = sub(p, "hyperlink")
            parent.set(f"{{{REL}}}id", link_id)
        run = sub(parent, "r")
        props = sub(run, "rPr")
        if url:
            sub(props, "color", val="245B92")
            sub(props, "u", val="single")
        if bold:
            sub(props, "b")
        sub(props, "sz", val=size)
        for i, line in enumerate(value.splitlines() or [""]):
            if i:
                sub(run, "br")
            sub(run, "t").text = line

    paragraph(memo["title"], 36, True)
    paragraph("Draft for owner and counsel review", 22, True)
    for section in memo["sections"]:
        paragraph(section["heading"], 28, True)
        cites = " ".join(f"[{citation}]" for citation in section["sourceIds"])
        paragraph(f'{section["analysis"]} {cites}'.strip())
    if memo["openQuestions"]:
        paragraph("Decisions and facts to confirm", 28, True)
        for question in memo["openQuestions"]:
            paragraph(f"• {question}")
    paragraph("Sources", 28, True)
    for source in memo["sources"]:
        paragraph(f'[{source["id"]}] {source["label"]}', 22, True)
        paragraph(source["text"])
        if source.get("url"):
            paragraph(source["url"], url=source["url"])

    parts = {
        "[Content_Types].xml": '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
        "_rels/.rels": '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
        DOCUMENT: ET.tostring(root, encoding="utf-8", xml_declaration=True),
        "word/_rels/document.xml.rels": ET.tostring(links, encoding="utf-8", xml_declaration=True),
    }
    output = io.BytesIO()
    with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as out:
        for name, contents in parts.items():
            out.writestr(name, contents)
    return output.getvalue()


def main(request):
    with package(request["documentBase64"]) as source:
        doc = parse_xml(source.read(DOCUMENT))
        body = doc.documentElement.getElementsByTagNameNS(W, "body")[0]
        paragraphs = list(body.getElementsByTagNameNS(W, "p"))
        if request["operation"] == "inspect":
            return {"paragraphs": [
                {"id": i, "text": value, "editable": bool(editable_runs(p))}
                for i, p in enumerate(paragraphs, 1) if (value := visible_text(p)).strip()
            ]}
        if request["operation"] != "export":
            raise ValueError("Unknown Word operation.")
        redline = tracked(source, doc, paragraphs, request["edits"])
        archive = io.BytesIO()
        with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as out:
            out.writestr("contract-redline.docx", redline)
            out.writestr("owner-memo.docx", memo_docx(request["memo"]))
        return {"zipBase64": base64.b64encode(archive.getvalue()).decode("ascii")}


if __name__ == "__main__":
    try:
        print(json.dumps(main(json.load(sys.stdin)), ensure_ascii=True))
    except (KeyError, IndexError, ValueError, zipfile.BadZipFile, ExpatError):
        sys.exit(2)
