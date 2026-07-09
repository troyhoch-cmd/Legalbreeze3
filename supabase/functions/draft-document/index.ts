import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { prompt, draft_type, title } = await req.json();
    if (!prompt) {
      return new Response(JSON.stringify({ error: "prompt is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const start = Date.now();
    const openaiKey = Deno.env.get("OPENAI_API_KEY");

    const typeInstructions: Record<string, string> = {
      contract: "Draft a professional legal contract. Use standard contract formatting with numbered sections, defined terms, and clear obligations for each party.",
      brief: "Draft a legal brief with proper formatting including caption, introduction, statement of facts, argument sections with headers, and conclusion.",
      memo: "Draft a legal memorandum with proper formatting: TO/FROM/DATE/RE header, Question Presented, Brief Answer, Facts, Analysis, and Conclusion sections.",
      letter: "Draft a professional legal letter with proper business letter formatting, clear purpose, factual recitation, legal basis, and requested action.",
      clause: "Draft a precise, professionally worded contract clause suitable for inclusion in a commercial agreement. Include any necessary definitions.",
      other: "Draft a professional legal document with appropriate formatting and structure for the requested type.",
    };

    const systemPrompt = `You are an expert legal drafting AI with decades of experience drafting professional legal documents. ${typeInstructions[draft_type] || typeInstructions.other} Produce complete, professional-quality drafts ready for attorney review. Use clear, precise legal language. Respond with a JSON object containing: title (string - a concise document title), content (string - the full draft document text, properly formatted with line breaks).`;

    let draftTitle = title || "";
    let content = "";

    if (openaiKey) {
      const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${openaiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt },
          ],
          response_format: { type: "json_object" },
          temperature: 0.4,
          max_tokens: 3000,
        }),
      });

      if (aiRes.ok) {
        const aiData = await aiRes.json();
        const parsed = JSON.parse(aiData.choices[0].message.content);
        draftTitle = title || parsed.title || `${draft_type.charAt(0).toUpperCase() + draft_type.slice(1)} Draft`;
        content = parsed.content || "";
      }
    } else {
      draftTitle = title || `${draft_type.charAt(0).toUpperCase() + draft_type.slice(1)} Draft`;
      content = `${draftTitle.toUpperCase()}\n\nThis draft has been generated based on your instructions: "${prompt}"\n\n[DRAFT CONTENT]\n\nThis document is prepared for attorney review and modification. All terms, conditions, and provisions should be reviewed and adapted to the specific circumstances of your matter.\n\n[SIGNATURE BLOCK]\n\n_______________________\nParty A\n\n_______________________\nParty B`;
    }

    const latencyMs = Date.now() - start;

    const authHeader = req.headers.get("Authorization");
    const token = authHeader?.replace("Bearer ", "");
    let firmId: string | null = null;
    let userId: string | null = null;

    const LEGALBREEZE_INTERNAL_FIRM_ID = "00000000-0000-0000-0000-000000000001";
    if (token) {
      try {
        const { data: userData } = await supabase.auth.getUser(token);
        if (userData?.user) {
          userId = userData.user.id;
          const { data: profile } = await supabase.from("profiles").select("firm_id, is_platform_admin").eq("id", userId).maybeSingle();
          firmId = profile?.firm_id || (profile?.is_platform_admin ? LEGALBREEZE_INTERNAL_FIRM_ID : null);
        }
      } catch (authError) {
        console.error("Auth error (non-fatal):", authError);
      }
    }

    let draftId = crypto.randomUUID();

    if (firmId && userId) {
      const { data: draft } = await supabase.from("document_drafts").insert({
        firm_id: firmId,
        user_id: userId,
        title: draftTitle,
        draft_type,
        prompt,
        content,
        model: "gpt-4o-mini",
        latency_ms: latencyMs,
      }).select("id").maybeSingle();

      if (draft?.id) draftId = draft.id;

      await supabase.from("analytics_events").insert({
        firm_id: firmId,
        user_id: userId,
        event_type: "document_draft",
        resource_type: "draft",
        resource_id: draftId,
        metadata: { latency_ms: latencyMs, draft_type, content_length: content.length },
      });
    }

    return new Response(JSON.stringify({
      id: draftId,
      title: draftTitle,
      content,
      draft_type,
      model: "gpt-4o-mini",
      latency_ms: latencyMs,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : "Drafting failed" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
