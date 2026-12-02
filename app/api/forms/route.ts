import { NextResponse } from "next/server";
import { renderEmail } from "@/lib/emailTemplate";

// Receives the three site forms and emails them through Resend. The API key
// stays on the server (env variable), never in the browser.
//
// Env variables:
//   RESEND_API_KEY      Resend API key
//   FORM_TO_EMAIL       where submissions are delivered (comma separated for several)
//   FORM_FROM_EMAIL     a sender on a domain verified in Resend,
//                       e.g. "Barcelona Tavern <forms@yourdomain.com>"

export const runtime = "nodejs";

type FormType = "contact" | "event" | "newsletter";

const FIELDS: Record<
  FormType,
  {
    subject: string;
    // Heading block of the email.
    title: string;
    intro: string;
    // Which field holds the sender's name, for the Reply button.
    nameKey: string;
    fields: [key: string, label: string, required: boolean][];
  }
> = {
  contact: {
    subject: "New website message",
    title: "You have a new message",
    intro: "Someone wrote to you through the contact page.",
    nameKey: "name",
    fields: [
      ["name", "Name", true],
      ["email", "Email", true],
      ["message", "Message", true],
    ],
  },
  event: {
    subject: "New large party / event inquiry",
    title: "New event inquiry",
    intro: "A guest would like to book a large party or private event.",
    nameKey: "fullName",
    fields: [
      ["fullName", "Full name", true],
      ["email", "Email", true],
      ["phone", "Phone", true],
      ["eventDate", "Event date", true],
      ["guestCount", "Guest count", true],
      ["eventType", "Event type", true],
      ["message", "Details", false],
    ],
  },
  newsletter: {
    subject: "New daily offers sign-up",
    title: "New offers sign-up",
    intro: "Someone asked to receive the daily offers.",
    nameKey: "name",
    fields: [
      ["name", "Name", true],
      ["email", "Email", true],
    ],
  },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fail = (error: string, status: number) =>
  NextResponse.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  // Honeypot: real visitors never see or fill this field. Pretend success so
  // bots get no signal.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const type = body.type as FormType;
  const config = FIELDS[type];
  if (!config) return fail("Unknown form.", 400);

  const values: Record<string, string> = {};
  for (const [key, label, required] of config.fields) {
    const raw = body[key];
    const value = typeof raw === "string" ? raw.trim().slice(0, 4000) : "";
    if (required && !value) return fail(`${label} is required.`, 400);
    values[key] = value;
  }
  if (!EMAIL_PATTERN.test(values.email)) {
    return fail("Please enter a valid email address.", 400);
  }
  if (type === "event" && !/^\d{10}$/.test(values.phone)) {
    return fail("Please enter a valid 10 digit phone number.", 400);
  }
  if (type === "event") {
    // Event date must be after today (Calgary time). en-CA gives YYYY-MM-DD.
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "America/Edmonton",
    });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.eventDate) || values.eventDate <= today) {
      return fail("Please choose an event date after today.", 400);
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FORM_TO_EMAIL;
  const from = process.env.FORM_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("Forms: RESEND_API_KEY, FORM_TO_EMAIL or FORM_FROM_EMAIL is not set.");
    return fail("This form is not available right now. Please call us.", 500);
  }

  const html = renderEmail({
    eyebrow: config.subject,
    title: config.title,
    intro: config.intro,
    rows: config.fields
      .filter(([key]) => values[key])
      .map(([key, label]): [string, string] => [label, values[key]]),
    replyTo: { name: values[config.nameKey], email: values.email },
  });
  const text = config.fields
    .filter(([key]) => values[key])
    .map(([key, label]) => `${label}: ${values[key]}`)
    .join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: to.split(",").map((address) => address.trim()),
      reply_to: values.email,
      subject: config.subject,
      html,
      text,
    }),
  });

  if (!response.ok) {
    console.error("Forms: Resend error", response.status, await response.text());
    return fail("We could not send your message. Please try again.", 502);
  }

  return NextResponse.json({ ok: true });
}
