import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface OAuthProviderConfig {
  authorizeUrl: string;
  tokenUrl: string;
  scopes: string;
  displayName: string;
  adminOnly: boolean;
}

const OAUTH_PROVIDERS: Record<string, OAuthProviderConfig> = {
  google_calendar: {
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    scopes: "https://www.googleapis.com/auth/calendar https://www.googleapis.com/auth/calendar.events",
    displayName: "Google Calendar",
    adminOnly: false,
  },
  microsoft_365: {
    authorizeUrl: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
    tokenUrl: "https://login.microsoftonline.com/common/oauth2/v2.0/token",
    scopes: "Calendars.ReadWrite User.Read offline_access",
    displayName: "Microsoft 365",
    adminOnly: false,
  },
  stripe: {
    authorizeUrl: "https://connect.stripe.com/oauth/authorize",
    tokenUrl: "https://connect.stripe.com/oauth/token",
    scopes: "read_write",
    displayName: "Stripe",
    adminOnly: true,
  },
  clio: {
    authorizeUrl: "https://app.clio.com/oauth/authorize",
    tokenUrl: "https://app.clio.com/oauth/token",
    scopes: "read write",
    displayName: "Clio",
    adminOnly: false,
  },
  mycase: {
    authorizeUrl: "https://app.mycase.com/oauth/authorize",
    tokenUrl: "https://app.mycase.com/oauth/token",
    scopes: "read write",
    displayName: "MyCase",
    adminOnly: false,
  },
  practicepanther: {
    authorizeUrl: "https://app.practicepanther.com/oauth/authorize",
    tokenUrl: "https://app.practicepanther.com/oauth/token",
    scopes: "read write",
    displayName: "PracticePanther",
    adminOnly: false,
  },
  docusign: {
    authorizeUrl: "https://account.docusign.com/oauth/auth",
    tokenUrl: "https://account.docusign.com/oauth/token",
    scopes: "signature extended",
    displayName: "DocuSign",
    adminOnly: true,
  },
  hellosign: {
    authorizeUrl: "https://app.hellosign.com/oauth/authorize",
    tokenUrl: "https://app.hellosign.com/oauth/token",
    scopes: "basic_account_info signature_request_access",
    displayName: "HelloSign",
    adminOnly: true,
  },
  google_drive: {
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    scopes: "https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/drive.readonly",
    displayName: "Google Drive",
    adminOnly: false,
  },
  onedrive: {
    authorizeUrl: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
    tokenUrl: "https://login.microsoftonline.com/common/oauth2/v2.0/token",
    scopes: "Files.ReadWrite Sites.ReadWrite.All User.Read offline_access",
    displayName: "OneDrive / SharePoint",
    adminOnly: false,
  },
};

const PROVIDER_PERMISSIONS: Record<string, string[]> = {
  google_calendar: ["Read/write calendar events", "Access event attendees and details"],
  microsoft_365: ["Read/write calendar events", "Access scheduling and availability"],
  stripe: ["Create and manage invoices", "Process payments", "View transaction history"],
  clio: ["Read/write contacts and matters", "Sync documents", "Sync time entries and billing"],
  mycase: ["Import matters and contacts", "Sync billing data"],
  practicepanther: ["Import matters and contacts"],
  docusign: ["Send signature requests", "Receive completed documents", "Track signing status"],
  hellosign: ["Send signature requests", "Receive completed documents"],
  google_drive: ["Read/write documents", "Manage folders and sharing"],
  onedrive: ["Read/write documents", "Manage SharePoint libraries"],
  email_smtp: ["Send emails on your behalf", "Access email templates"],
};

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function exchangeCodeForTokens(
  provider: string,
  code: string,
  redirectUri: string
): Promise<{ access_token: string; refresh_token?: string; expires_in?: number } | null> {
  const config = OAUTH_PROVIDERS[provider];
  if (!config) return null;

  const clientId = Deno.env.get(`${provider.toUpperCase()}_CLIENT_ID`) ||
                   Deno.env.get("GOOGLE_CLIENT_ID") ||
                   Deno.env.get("MICROSOFT_CLIENT_ID");
  const clientSecret = Deno.env.get(`${provider.toUpperCase()}_CLIENT_SECRET`) ||
                       Deno.env.get("GOOGLE_CLIENT_SECRET") ||
                       Deno.env.get("MICROSOFT_CLIENT_SECRET");

  if (!clientId || !clientSecret) {
    console.error(`Missing OAuth credentials for ${provider}`);
    return null;
  }

  try {
    const params = new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      client_id: clientId,
      client_secret: clientSecret,
    });

    const response = await fetch(config.tokenUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Token exchange failed for ${provider}:`, errorText);
      return null;
    }

    return await response.json();
  } catch (err) {
    console.error(`Token exchange error for ${provider}:`, err);
    return null;
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return jsonResponse({ error: "Missing authorization header" }, 401);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("firm_id, role, is_platform_admin")
      .eq("id", user.id)
      .maybeSingle();

    const LEGALBREEZE_INTERNAL_FIRM_ID = "00000000-0000-0000-0000-000000000001";
    const firmId = profile?.firm_id || (profile?.is_platform_admin ? LEGALBREEZE_INTERNAL_FIRM_ID : null);

    if (!firmId) {
      return jsonResponse({ error: "No firm associated" }, 403);
    }

    const isAdmin = profile?.role === "admin" || profile?.is_platform_admin;
    if (!isAdmin) {
      return jsonResponse(
        { error: "Only firm admins can manage integrations" },
        403
      );
    }

    const url = new URL(req.url);
    const pathParts = url.pathname.split("/").filter(Boolean);
    const action = pathParts[pathParts.length - 1];

    const serviceClient = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    if (req.method === "POST" && action === "initiate") {
      const { provider, redirect_url } = await req.json();

      if (!provider || !redirect_url) {
        return jsonResponse(
          { error: "provider and redirect_url are required" },
          400
        );
      }

      const config = OAUTH_PROVIDERS[provider];
      if (!config) {
        return jsonResponse(
          {
            provider,
            oauth_required: false,
            message: `${provider} uses API key authentication. Configure via dashboard settings.`,
          },
          200
        );
      }

      const state = crypto.randomUUID();
      const permissions = PROVIDER_PERMISSIONS[provider] || [];

      await serviceClient.from("integration_connections").upsert(
        {
          firm_id: firmId,
          created_by: user.id,
          provider,
          display_name: config.displayName,
          status: "disconnected",
          permissions,
          admin_only: config.adminOnly,
          config: { oauth_state: state, redirect_url },
        },
        { onConflict: "firm_id,provider", ignoreDuplicates: false }
      );

      const params = new URLSearchParams({
        response_type: "code",
        scope: config.scopes,
        state,
        redirect_uri: redirect_url,
        access_type: "offline",
        prompt: "consent",
      });

      let authorizeUrl = config.authorizeUrl;
      if (provider === "stripe") {
        const stripeClientId = Deno.env.get("STRIPE_CLIENT_ID");
        if (stripeClientId) {
          params.set("client_id", stripeClientId);
        }
      } else {
        const clientIdEnvVar = provider.includes("google") ? "GOOGLE_CLIENT_ID" :
                              provider.includes("microsoft") || provider === "onedrive" ? "MICROSOFT_CLIENT_ID" :
                              `${provider.toUpperCase()}_CLIENT_ID`;
        const clientId = Deno.env.get(clientIdEnvVar);
        if (clientId) {
          params.set("client_id", clientId);
        }
      }

      return jsonResponse({
        oauth_url: `${authorizeUrl}?${params.toString()}`,
        state,
        provider,
      });
    }

    if (req.method === "POST" && action === "callback") {
      const { provider, code, state } = await req.json();

      if (!provider || !code || !state) {
        return jsonResponse(
          { error: "provider, code, and state are required" },
          400
        );
      }

      const { data: connection } = await serviceClient
        .from("integration_connections")
        .select("id, config")
        .eq("firm_id", firmId)
        .eq("provider", provider)
        .maybeSingle();

      if (!connection) {
        return jsonResponse(
          { error: "No pending connection found for this provider" },
          404
        );
      }

      const storedState = (connection.config as Record<string, string>)?.oauth_state;
      const redirectUrl = (connection.config as Record<string, string>)?.redirect_url;

      if (storedState !== state) {
        return jsonResponse({ error: "Invalid OAuth state" }, 403);
      }

      const tokens = await exchangeCodeForTokens(provider, code, redirectUrl || "");

      const configData: Record<string, unknown> = {
        oauth_completed: true,
        connected_at: new Date().toISOString(),
      };

      if (tokens) {
        configData.has_tokens = true;
        configData.token_expires_at = tokens.expires_in
          ? new Date(Date.now() + tokens.expires_in * 1000).toISOString()
          : null;
      }

      await serviceClient
        .from("integration_connections")
        .update({
          status: "connected",
          config: configData,
          last_sync_at: new Date().toISOString(),
          last_error: "",
          updated_at: new Date().toISOString(),
        })
        .eq("id", connection.id);

      await serviceClient.from("integration_audit_logs").insert({
        firm_id: firmId,
        connection_id: connection.id,
        user_id: user.id,
        event_type: "connected",
        provider,
        details: `OAuth flow completed for ${OAUTH_PROVIDERS[provider]?.displayName || provider}`,
      });

      return jsonResponse({
        success: true,
        connection_id: connection.id,
        provider,
      });
    }

    if (req.method === "POST" && action === "revoke") {
      const { provider } = await req.json();

      if (!provider) {
        return jsonResponse({ error: "provider is required" }, 400);
      }

      const { data: connection } = await serviceClient
        .from("integration_connections")
        .select("id")
        .eq("firm_id", firmId)
        .eq("provider", provider)
        .maybeSingle();

      if (!connection) {
        return jsonResponse({ error: "No connection found" }, 404);
      }

      await serviceClient
        .from("integration_connections")
        .update({
          status: "disconnected",
          config: {},
          last_error: "",
          updated_at: new Date().toISOString(),
        })
        .eq("id", connection.id);

      await serviceClient.from("integration_audit_logs").insert({
        firm_id: firmId,
        connection_id: connection.id,
        user_id: user.id,
        event_type: "disconnected",
        provider,
        details: `Disconnected ${OAUTH_PROVIDERS[provider]?.displayName || provider}`,
      });

      return jsonResponse({ success: true, provider });
    }

    return jsonResponse({ error: "Unknown action" }, 404);
  } catch (err) {
    console.error("Integration auth error:", err);
    return jsonResponse(
      { error: err instanceof Error ? err.message : "Internal server error" },
      500
    );
  }
});
