import { Resend } from "resend";
import { SITE } from "./site";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Sends an owner notification. Does nothing (silently) unless RESEND_API_KEY and OWNER_EMAIL are set. */
export async function notifyOwner(subject: string, fields: Record<string, string | undefined>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.OWNER_EMAIL;
  if (!apiKey || !to) return;
  try {
    const rows = Object.entries(fields)
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0"><strong>${esc(k)}</strong></td><td>${esc(v!).replace(/\n/g, "<br>")}</td></tr>`)
      .join("");
    await new Resend(apiKey).emails.send({
      // "onboarding@resend.dev" works for testing; verify your own domain in Resend for production.
      from: `${SITE.name} Website <onboarding@resend.dev>`,
      to,
      subject,
      html: `<h2>${esc(subject)}</h2><table>${rows}</table>`,
    });
  } catch (err) {
    // Never let an email problem break a form submission.
    console.error("Owner notification failed:", err instanceof Error ? err.message : err);
  }
}
