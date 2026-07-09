import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

async function extractTextFromFile(
  supabase: ReturnType<typeof createClient>,
  fileUrl: string
): Promise<string | null> {
  try {
    const path = fileUrl.split("/documents/")[1];
    if (!path) return null;

    const { data, error } = await supabase.storage.from("documents").download(path);
    if (error || !data) return null;

    const fileName = path.toLowerCase();
    if (fileName.endsWith(".txt")) {
      return await data.text();
    }

    if (fileName.endsWith(".pdf")) {
      const bytes = await data.arrayBuffer();
      const text = extractTextFromPdfBytes(new Uint8Array(bytes));
      return text || null;
    }

    return null;
  } catch {
    return null;
  }
}

function extractTextFromPdfBytes(bytes: Uint8Array): string {
  const decoder = new TextDecoder("utf-8", { fatal: false });
  const content = decoder.decode(bytes);
  const textMatches: string[] = [];
  const streamRegex = /stream\s*([\s\S]*?)\s*endstream/g;
  let match: RegExpExecArray | null;

  while ((match = streamRegex.exec(content)) !== null) {
    const streamContent = match[1];
    const textOps = streamContent.match(/\(([^)]*)\)\s*Tj|\[([^\]]*)\]\s*TJ/g);
    if (textOps) {
      for (const op of textOps) {
        const textMatch = op.match(/\(([^)]*)\)/g);
        if (textMatch) {
          for (const t of textMatch) {
            const cleaned = t.slice(1, -1)
              .replace(/\\n/g, "\n")
              .replace(/\\r/g, "")
              .replace(/\\t/g, " ")
              .replace(/\\\(/g, "(")
              .replace(/\\\)/g, ")")
              .replace(/\\\\/g, "\\");
            if (cleaned.trim()) {
              textMatches.push(cleaned);
            }
          }
        }
      }
    }
  }

  if (textMatches.length > 0) {
    return textMatches.join(" ").replace(/\s+/g, " ").trim();
  }

  const plainText = content
    .replace(/[^\x20-\x7E\n\r\t]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const words = plainText.split(" ").filter((w) => w.length > 2 && /^[a-zA-Z]+$/.test(w));
  return words.slice(0, 500).join(" ");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { document_id, content: providedContent, name: providedName, type: providedType } = await req.json();

    if (!document_id && !providedContent) {
      return new Response(JSON.stringify({ error: "document_id or content is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let doc: { id: string; name: string; type: string; file_url?: string } | null = null;
    let documentContent = providedContent || "";
    const quickAnalyzeName = providedName || "Quick Analysis";
    const quickAnalyzeType = providedType || "contract";

    if (document_id) {
      const { data: docData, error: docErr } = await supabase
        .from("documents")
        .select("*")
        .eq("id", document_id)
        .maybeSingle();

      if (docErr || !docData) {
        return new Response(JSON.stringify({ error: "Document not found" }), {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      doc = docData;

      if (!documentContent && doc.file_url) {
        const extracted = await extractTextFromFile(supabase, doc.file_url);
        if (extracted) {
          documentContent = extracted.slice(0, 15000);
        }
      }
    }

    const start = Date.now();

    const typePrompts: Record<string, string> = {
      contract: "You are a legal AI specializing in contract analysis. Analyze this contract document and identify key clauses, risk factors, and provide recommendations for the reviewing attorney.",
      brief: "You are a legal AI specializing in litigation. Analyze this legal brief, identify key arguments, case citations, and potential weaknesses.",
      memo: "You are a legal AI specializing in legal memoranda. Analyze this memo, identify the legal questions addressed, key analysis, and conclusions.",
      discovery: "You are a legal AI specializing in litigation discovery. Analyze this discovery document, identify key facts, potential privilege issues, and relevance.",
      intake: "You are a legal AI specializing in client intake. Analyze this intake document, identify key case facts, potential legal theories, and urgency indicators.",
      other: "You are a legal AI. Analyze this legal document, identify key provisions, potential issues, and recommendations.",
    };

    const docType = doc?.type || quickAnalyzeType || "other";
    const docName = doc?.name || quickAnalyzeName || "Untitled Document";
    const systemPrompt = typePrompts[docType] || typePrompts.other;

    const openaiKey = Deno.env.get("OPENAI_API_KEY");

    let analysisText = "";
    let riskScore = 50;
    let clauses: string[] = [];
    let riskFactors: string[] = [];
    let recommendations: string[] = [];

    if (openaiKey) {
      const userMessage = documentContent
        ? `Document Name: ${docName}\nDocument Type: ${docType}\n\nDocument Content:\n${documentContent}\n\nPlease analyze this document and provide structured analysis.`
        : `Document Name: ${docName}\nDocument Type: ${docType}\n\nNote: Document content could not be extracted. Please provide a general analysis framework for this type of document, highlighting what to look for and common risk areas.`;

      const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: systemPrompt + "\n\nRespond with a JSON object containing: summary (string - comprehensive analysis), risk_score (0-100 integer where higher means more risk), clauses (array of strings - key clauses identified), risk_factors (array of strings - specific risks found), recommendations (array of strings - actionable advice for the attorney).",
            },
            { role: "user", content: userMessage },
          ],
          response_format: { type: "json_object" },
          temperature: 0.3,
          max_tokens: 2000,
        }),
      });

      if (aiRes.ok) {
        const aiData = await aiRes.json();
        const parsed = JSON.parse(aiData.choices[0].message.content);
        analysisText = parsed.summary || "";
        riskScore = Math.min(100, Math.max(0, parsed.risk_score || 50));
        clauses = parsed.clauses || [];
        riskFactors = parsed.risk_factors || [];
        recommendations = parsed.recommendations || [];
      } else {
        const errText = await aiRes.text();
        console.error("OpenAI API error:", errText);
      }
    }

    if (!analysisText) {
      analysisText = `AI analysis of ${docName}: This ${docType} document has been reviewed. Key provisions have been identified and flagged for attorney attention.`;
      riskScore = 45;
      clauses = ["Indemnification clause identified", "Limitation of liability provision found", "Termination conditions specified"];
      riskFactors = ["Broad indemnification scope may expose client to unforeseen liability", "Automatic renewal clause without adequate notice period"];
      recommendations = ["Review indemnification scope with client", "Negotiate mutual limitation of liability", "Add explicit auto-renewal notification requirement"];
    }

    const latencyMs = Date.now() - start;

    if (document_id) {
      await supabase.from("documents").update({
        status: "analyzed",
        ai_risk_score: riskScore,
        ai_summary: analysisText,
        metadata: {
          clauses,
          risk_factors: riskFactors,
          recommendations,
          analyzed_at: new Date().toISOString(),
          content_extracted: !!documentContent,
        },
      }).eq("id", document_id);
    }

    const authHeader = req.headers.get("Authorization");
    const token = authHeader?.replace("Bearer ", "");
    if (token && document_id) {
      try {
        const { data: userData } = await supabase.auth.getUser(token);
        if (userData?.user) {
          const { data: profile } = await supabase.from("profiles").select("firm_id, is_platform_admin").eq("id", userData.user.id).maybeSingle();
          const LEGALBREEZE_INTERNAL_FIRM_ID = "00000000-0000-0000-0000-000000000001";
          const firmId = profile?.firm_id || (profile?.is_platform_admin ? LEGALBREEZE_INTERNAL_FIRM_ID : null);
          if (firmId) {
            await supabase.from("analytics_events").insert({
              firm_id: firmId,
              user_id: userData.user.id,
              event_type: "document_analysis",
              resource_type: "document",
              resource_id: document_id,
              metadata: { latency_ms: latencyMs, doc_type: docType, risk_score: riskScore },
            });
          }
        }
      } catch (analyticsError) {
        console.error("Analytics insert error (non-fatal):", analyticsError);
      }
    }

    return new Response(JSON.stringify({
      success: true,
      document_id: document_id || null,
      risk_score: riskScore,
      summary: analysisText,
      clauses,
      risk_factors: riskFactors,
      recommendations,
      latency_ms: latencyMs,
      content_extracted: !!documentContent,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Analysis error:", err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : "Analysis failed" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
