import nodemailer from "nodemailer";
import type { Locale } from "@/i18n/config";
import { formatInquiryHtml, formatInquiryText, type Inquiry } from "@/lib/inquiry";

type SendResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed" };

function smtpReady() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function subjectFor(inquiry: Inquiry) {
  return `Transportanfrage: ${inquiry.name} | ${inquiry.pickup} → ${inquiry.delivery}`
    .replace(/[\r\n]+/g, " ")
    .slice(0, 140);
}

async function sendSmtp(inquiry: Inquiry, locale: Locale): Promise<SendResult> {
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: process.env.MAIL_TO || "dispo.s-trans@hotmail.com",
    replyTo: inquiry.email,
    subject: subjectFor(inquiry),
    text: formatInquiryText(inquiry, locale),
    html: formatInquiryHtml(inquiry, locale),
  });

  return { ok: true };
}

async function sendResend(inquiry: Inquiry, locale: Locale): Promise<SendResult> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM,
      to: [process.env.MAIL_TO || "dispo.s-trans@hotmail.com"],
      reply_to: inquiry.email,
      subject: subjectFor(inquiry),
      text: formatInquiryText(inquiry, locale),
      html: formatInquiryHtml(inquiry, locale),
    }),
  });

  if (!response.ok) {
    return { ok: false, reason: "failed" };
  }

  return { ok: true };
}

export async function sendInquiry(inquiry: Inquiry, locale: Locale = "de"): Promise<SendResult> {
  try {
    if (smtpReady()) return await sendSmtp(inquiry, locale);
    if (process.env.RESEND_API_KEY && process.env.MAIL_FROM) return await sendResend(inquiry, locale);
    return { ok: false, reason: "not_configured" };
  } catch (error) {
    console.error("mail send failed", error instanceof Error ? error.message : "unknown");
    return { ok: false, reason: "failed" };
  }
}
