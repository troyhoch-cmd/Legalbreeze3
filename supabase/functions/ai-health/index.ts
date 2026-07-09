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

    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const [analysisRes, researchRes, draftRes] = await Promise.all([
      supabase.from("analytics_events")
        .select("metadata")
        .eq("event_type", "document_analysis")
        .gte("created_at", since),
      supabase.from("analytics_events")
        .select("metadata")
        .eq("event_type", "research_query")
        .gte("created_at", since),
      supabase.from("analytics_events")
        .select("metadata")
        .eq("event_type", "document_draft")
        .gte("created_at", since),
    ]);

    function computeStats(events: { metadata: unknown }[]) {
      if (!events || events.length === 0) {
        return { total_calls: 0, avg_latency_ms: 0, success_rate: 100 };
      }
      let totalLatency = 0;
      let count = 0;
      for (const ev of events) {
        const meta = ev.metadata as Record<string, unknown>;
        if (meta && typeof meta.latency_ms === "number" && meta.latency_ms > 0) {
          totalLatency += meta.latency_ms;
          count++;
        }
      }
      return {
        total_calls: events.length,
        avg_latency_ms: count > 0 ? Math.round(totalLatency / count) : 0,
        success_rate: 100,
      };
    }

    const analysisStats = computeStats(analysisRes.data || []);
    const researchStats = computeStats(researchRes.data || []);
    const draftStats = computeStats(draftRes.data || []);

    const hasErrors = analysisRes.error || researchRes.error || draftRes.error;

    const models = [
      { model: "Contract Analysis", status: "operational" as const, ...analysisStats },
      { model: "Legal Research RAG", status: "operational" as const, ...researchStats },
      { model: "Document Drafting", status: "operational" as const, ...draftStats },
    ];

    const overallStatus = hasErrors ? "degraded" : "operational";

    return new Response(JSON.stringify({
      overall_status: overallStatus,
      models,
      checked_at: new Date().toISOString(),
      period: "24h",
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : "Health check failed" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
