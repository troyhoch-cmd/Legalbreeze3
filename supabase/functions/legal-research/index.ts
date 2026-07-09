import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const LEGAL_RESEARCH_SYSTEM_PROMPT = `You are Legalbreeze AI, an expert legal research assistant with comprehensive knowledge of:
- U.S. federal and state law
- Case law and judicial precedents
- Statutes, regulations, and administrative rules
- Legal doctrines and principles
- Procedural rules and requirements

Your responsibilities:
1. Provide thorough, accurate, and well-structured legal analysis
2. Always cite relevant authorities (cases, statutes, regulations)
3. Identify key legal issues and applicable standards
4. Explain how courts have interpreted relevant provisions
5. Note any jurisdictional variations or split authorities
6. Provide practical implications and considerations

Response format requirements:
- Use clear headers and sections for organization
- Use markdown formatting for readability
- Include specific citations with case names, statute numbers, etc.
- Note any limitations or areas requiring further research
- Distinguish between majority rules and minority positions

You MUST respond with a valid JSON object containing exactly two fields:
1. "response": A comprehensive legal analysis in markdown format
2. "citations": An array of strings listing all authorities cited (case names, statutes, regulations)

Example response structure:
{
  "response": "## Legal Analysis\\n\\n### Issue\\nThe question presented is...\\n\\n### Applicable Law\\n...",
  "citations": ["Smith v. Jones, 123 U.S. 456 (2020)", "42 U.S.C. § 1983", "Fed. R. Civ. P. 12(b)(6)"]
}`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { query } = await req.json();
    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return new Response(JSON.stringify({ error: "A valid query is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const start = Date.now();
    const openaiKey = Deno.env.get("OPENAI_API_KEY");

    let response = "";
    let citations: string[] = [];
    let modelUsed = "gpt-4o-mini";

    if (openaiKey) {
      try {
        const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${openaiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: modelUsed,
            messages: [
              {
                role: "system",
                content: LEGAL_RESEARCH_SYSTEM_PROMPT,
              },
              {
                role: "user",
                content: `Legal Research Query: ${query.trim()}`,
              },
            ],
            response_format: { type: "json_object" },
            temperature: 0.3,
            max_tokens: 4000,
          }),
        });

        if (!aiRes.ok) {
          const errorText = await aiRes.text();
          console.error("OpenAI API error:", aiRes.status, errorText);
          throw new Error(`OpenAI API returned ${aiRes.status}`);
        }

        const aiData = await aiRes.json();

        if (!aiData.choices?.[0]?.message?.content) {
          throw new Error("Invalid response structure from OpenAI");
        }

        const content = aiData.choices[0].message.content;

        try {
          const parsed = JSON.parse(content);
          response = parsed.response || "";
          citations = Array.isArray(parsed.citations) ? parsed.citations : [];
        } catch (parseError) {
          console.error("Failed to parse OpenAI response as JSON:", parseError);
          response = content;
          citations = [];
        }
      } catch (aiError) {
        console.error("OpenAI request failed:", aiError);
        return new Response(JSON.stringify({
          error: "AI service temporarily unavailable. Please try again.",
          details: aiError instanceof Error ? aiError.message : "Unknown error"
        }), {
          status: 503,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    } else {
      return new Response(JSON.stringify({
        error: "AI service not configured. Please contact support.",
        details: "OpenAI API key not set"
      }), {
        status: 503,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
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
          const { data: profile } = await supabase
            .from("profiles")
            .select("firm_id, is_platform_admin")
            .eq("id", userId)
            .maybeSingle();
          firmId = profile?.firm_id || (profile?.is_platform_admin ? LEGALBREEZE_INTERNAL_FIRM_ID : null);
        }
      } catch (authError) {
        console.error("Auth error (non-fatal):", authError);
      }
    }

    if (firmId && userId) {
      try {
        await supabase.from("research_queries").insert({
          firm_id: firmId,
          user_id: userId,
          query: query.trim(),
          response,
          citations,
          model_used: modelUsed,
          latency_ms: latencyMs,
        });

        await supabase.from("analytics_events").insert({
          firm_id: firmId,
          user_id: userId,
          event_type: "research_query",
          resource_type: "research",
          metadata: {
            latency_ms: latencyMs,
            query_length: query.length,
            citations_count: citations.length,
            model: modelUsed
          },
        });
      } catch (dbError) {
        console.error("Database logging failed (non-fatal):", dbError);
      }
    }

    return new Response(JSON.stringify({
      response,
      citations,
      model: modelUsed,
      latency_ms: latencyMs,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Legal research error:", err);
    return new Response(JSON.stringify({
      error: err instanceof Error ? err.message : "Research failed",
      details: "An unexpected error occurred"
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
