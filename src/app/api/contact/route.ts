import { getRequestContext } from "@cloudflare/next-on-pages";

export const runtime = "edge";

type ContactPayload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  industry?: string;
  service?: string;
  message?: string;
};

/**
 * Read a configuration value from either the Cloudflare runtime environment
 * (when deployed via @cloudflare/next-on-pages) or process.env (local dev).
 */
function readEnv(key: string): string | undefined {
  if (process.env[key]) return process.env[key];
  try {
    const ctx = getRequestContext();
    const value = (ctx?.env as Record<string, unknown> | undefined)?.[key];
    if (typeof value === "string") return value;
  } catch {
    // Not running inside a Cloudflare context (e.g. local `next dev`/`next start`).
  }
  return undefined;
}

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  // Basic server-side validation. `message` is required; contact details optional-but-encouraged.
  const name = (payload.name || "").trim();
  const email = (payload.email || "").trim();
  const message = (payload.message || "").trim();

  if (!name || !email || !message) {
    return json({ error: "Please provide your name, email and a short message." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please provide a valid email address." }, 400);
  }

  const apiKey = readEnv("RESEND_API_KEY");
  const to = readEnv("CONTACT_TO_EMAIL");
  const from = readEnv("CONTACT_FROM_EMAIL");

  if (!apiKey || !to || !from) {
    // Configuration is missing — do not pretend the message was delivered.
    return json(
      { error: "The enquiry form is not configured yet. Please email us directly." },
      503,
    );
  }

  const rows: [string, string | undefined][] = [
    ["Name", name],
    ["Company", payload.company],
    ["Email", email],
    ["Telephone", payload.phone],
    ["Industry", payload.industry],
    ["Service required", payload.service],
  ];

  const html = `
    <h2>New enquiry from the Riskwood website</h2>
    <table cellpadding="6" style="border-collapse:collapse">
      ${rows
        .filter(([, v]) => v && String(v).trim())
        .map(
          ([label, value]) =>
            `<tr><td style="font-weight:bold;vertical-align:top">${escapeHtml(label)}</td><td>${escapeHtml(
              String(value),
            )}</td></tr>`,
        )
        .join("")}
    </table>
    <p style="font-weight:bold;margin-top:16px">Message</p>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New website enquiry${payload.company ? ` — ${payload.company}` : ""}`,
        html,
      }),
    });

    if (!response.ok) {
      return json({ error: "We could not send your enquiry. Please email us directly." }, 502);
    }

    return json({ ok: true }, 200);
  } catch {
    return json({ error: "We could not send your enquiry. Please email us directly." }, 502);
  }
}
