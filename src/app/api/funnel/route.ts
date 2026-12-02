import { Resend } from "resend";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { generateFirstResponse } from "@/lib/agent";
import { STEP_LABELS_DE } from "@/components/funnel/questions";

export const dynamic = "force-dynamic";

function getResend() {
  return new Resend((process.env.RESEND_API_KEY || "").trim());
}

// Legacy-Labels (alte Leads mit numerischen Keys "0".."6")
const LEGACY_STEP_LABELS = [
  "Aktuelle Situation",
  "Bereiche",
  "Unternehmensgröße",
  "Herausforderungen",
  "Branche",
  "Umsatzziel",
  "Zeitplan",
];

function labelForKey(key: string): string {
  if (/^\d+$/.test(key)) {
    return LEGACY_STEP_LABELS[Number(key)] ?? `Frage ${Number(key) + 1}`;
  }
  return STEP_LABELS_DE[key] ?? key;
}

const PATH_LABELS: Record<string, string> = {
  strategy: "Strategische Beratung",
  process: "Prozesse verbessern",
  founding: "Neugründung",
  scaling: "Skalieren",
};

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;
const str = (v: unknown, max: number) => (typeof v === "string" && v.length <= max ? v.trim() : null);

// Eingaben prüfen: ohne gültige Mailadresse und Grenzen darf niemand über dieses Formular Mails in Namen der Geschäftsführung auslösen.
function validate(body: unknown) {
  const b = body as { answers?: unknown; contact?: Record<string, unknown>; path?: unknown; consent?: { given_at?: unknown } } | null;
  if (!b || typeof b !== "object" || !b.contact || typeof b.contact !== "object") return null;
  const name = str(b.contact.name, 120);
  const email = str(b.contact.email, 200);
  if (!name || !email || !EMAIL_RE.test(email)) return null;
  const opt = (k: string, max: number) => (b.contact![k] == null || b.contact![k] === "" ? "" : str(b.contact![k], max));
  const unternehmen = opt("unternehmen", 160), telefon = opt("telefon", 60), nachricht = opt("nachricht", 3000);
  if (unternehmen === null || telefon === null || nachricht === null) return null;
  if (!b.answers || typeof b.answers !== "object" || Array.isArray(b.answers)) return null;
  const entries = Object.entries(b.answers as Record<string, unknown>);
  if (entries.length > 30) return null;
  const answers: Record<string, string[]> = {};
  for (const [k, v] of entries) {
    if (!/^[\w-]{1,40}$/.test(k) || !Array.isArray(v) || v.length > 30 || v.some((x) => typeof x !== "string" || x.length > 300)) return null;
    answers[k] = v as string[];
  }
  const path = typeof b.path === "string" && b.path in PATH_LABELS ? b.path : undefined;
  const given = b.consent?.given_at;
  const consent = typeof given === "string" && !isNaN(Date.parse(given)) ? { given_at: given } : undefined;
  return { answers, path, consent, contact: { name, email, unternehmen, telefon, nachricht } };
}

// shortcut: Zähler pro Serverless-Instanz im Speicher (nicht geteilt zwischen Instanzen), bei Bedarf auf Upstash/Redis umstellen.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}

export async function POST(req: Request) {
  try {
    const ip = (req.headers.get("x-forwarded-for") || "unbekannt").split(",")[0].trim();
    if (limited(ip)) return NextResponse.json({ error: "Zu viele Anfragen. Bitte später erneut versuchen." }, { status: 429 });
    const parsed = validate(await req.json().catch(() => null));
    if (!parsed) return NextResponse.json({ error: "Ungültige Eingabe." }, { status: 400 });
    const { answers, contact, path, consent } = parsed;

    // Pfad und Consent als Meta-Properties in funnel_answers speichern
    // (jsonb erlaubt schemalose Erweiterung – alte Leads bleiben gültig)
    const enrichedAnswers = {
      ...answers,
      ...(path ? { _path: path } : {}),
      ...(consent?.given_at
        ? { _consent_given_at: consent.given_at }
        : {}),
    };

    // 1. Lead in Datenbank speichern
    const { data: lead, error: dbError } = await supabaseAdmin()
      .from("leads")
      .insert({
        name: contact.name,
        unternehmen: contact.unternehmen || null,
        email: contact.email,
        telefon: contact.telefon || null,
        nachricht: contact.nachricht || null,
        funnel_answers: enrichedAnswers,
        status: "in_progress",
      })
      .select()
      .single();

    if (dbError) {
      console.error("DB error:", dbError);
      return NextResponse.json({ error: "Interner Fehler" }, { status: 500 });
    }

    // 2. Admin-Benachrichtigung an das Team
    const answersHtml = Object.entries(answers)
      .filter(([key]) => !key.startsWith("_"))
      .map(
        ([key, values]) =>
          `<tr>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;color:#12372b;vertical-align:top;">${labelForKey(key)}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #eee;">${esc((values as string[]).join(", "))}</td>
          </tr>`
      )
      .join("");

    const pathLabel = path && PATH_LABELS[path] ? PATH_LABELS[path] : null;
    const pathRowHtml = pathLabel
      ? `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;color:#8a5320;vertical-align:top;">Pfad</td><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;">${pathLabel}</td></tr>`
      : "";

    const consentRowHtml = consent?.given_at
      ? `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;color:#12372b;">DSGVO-Einwilligung</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">Erteilt am ${new Date(consent.given_at).toLocaleString("de-DE")}</td></tr>`
      : "";

    const adminHtml = `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:#12372b;padding:24px;border-radius:12px 12px 0 0;">
          <h1 style="color:#8a5320;margin:0;font-size:22px;">Neue Funnel-Anfrage</h1>
          <p style="color:rgba(255,255,255,0.7);margin:8px 0 0;">Der Agent übernimmt automatisch die erste Antwort</p>
        </div>
        <div style="background:#fff;padding:24px;border:1px solid #eee;">
          <h2 style="color:#12372b;font-size:16px;margin:0 0 16px;">Kontaktdaten</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;color:#12372b;">Name</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${esc(contact.name)}</td></tr>
            <tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;color:#12372b;">Unternehmen</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${esc(contact.unternehmen || "–")}</td></tr>
            <tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;color:#12372b;">E-Mail</td><td style="padding:8px 12px;border-bottom:1px solid #eee;"><a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a></td></tr>
            <tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;color:#12372b;">Telefon</td><td style="padding:8px 12px;border-bottom:1px solid #eee;"><a href="tel:${esc(contact.telefon)}">${esc(contact.telefon)}</a></td></tr>
            <tr><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:600;color:#12372b;">Nachricht</td><td style="padding:8px 12px;border-bottom:1px solid #eee;">${esc(contact.nachricht || "–")}</td></tr>
            ${consentRowHtml}
          </table>
          <h2 style="color:#12372b;font-size:16px;margin:24px 0 16px;">Funnel-Antworten</h2>
          <table style="width:100%;border-collapse:collapse;">${pathRowHtml}${answersHtml}</table>
        </div>
      </div>
    `;

    // Admin-Mail nicht-blockierend (bounce soll den Flow nicht killen)
    try {
      await getResend().emails.send({
        from: "360 Wealth & Performance Funnel <funnel@erfolgsschmieder.de>",
        to: ["info@erfolgsschmieder.de"],
        replyTo: contact.email,
        subject: `Neue Anfrage von ${contact.name}${contact.unternehmen ? ` (${contact.unternehmen})` : ""}`,
        html: adminHtml,
      });
    } catch (adminMailError) {
      console.error("Admin mail error (non-blocking):", adminMailError);
    }

    // 3. Agent generiert persönliche erste Antwort an den Lead
    try {
      const agentResponse = await generateFirstResponse({
        name: contact.name,
        unternehmen: contact.unternehmen,
        email: contact.email,
        telefon: contact.telefon,
        nachricht: contact.nachricht,
        funnel_answers: answers,
        funnel_path: path,
      });

      // HTML-Version mit Zeilenumbrüchen
      const bodyHtml = agentResponse.body
        .split("\n")
        .map((line) => `<p style="margin:0 0 12px;line-height:1.6;color:#333;">${esc(line) || "&nbsp;"}</p>`)
        .join("");

      const leadEmailHtml = `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;">
          ${bodyHtml}
        </div>
      `;

      const { data: sendResult, error: sendError } = await getResend().emails.send({
        from: "E. Cetinkaya <enes@erfolgsschmieder.de>",
        to: [contact.email],
        replyTo: "info@erfolgsschmieder.de",
        subject: agentResponse.subject,
        html: leadEmailHtml,
        text: agentResponse.body,
      });

      if (sendError) {
        console.error("Agent send error:", sendError);
      }

      // 4. Konversation in DB speichern
      await supabaseAdmin().from("conversations").insert({
        lead_id: lead.id,
        direction: "outbound",
        sender: "enes@erfolgsschmieder.de",
        recipient: contact.email,
        subject: agentResponse.subject,
        body: agentResponse.body,
        author: "agent",
        message_id: sendResult?.id || null,
      });
    } catch (agentError) {
      console.error("Agent error:", agentError);
      // Lead ist trotzdem gespeichert, Admin ist benachrichtigt
      await supabaseAdmin()
        .from("leads")
        .update({ status: "awaiting_human" })
        .eq("id", lead.id);
    }

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Interner Fehler" }, { status: 500 });
  }
}
