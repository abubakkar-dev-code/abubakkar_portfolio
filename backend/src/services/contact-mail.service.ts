import nodemailer from "nodemailer";

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export async function emailContactMessage({ name, email, phone, message }: ContactMessage) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_TO_EMAIL } = process.env;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const secure = process.env.SMTP_SECURE === undefined
    ? port === 465
    : process.env.SMTP_SECURE === "true";
  const from = SMTP_FROM || SMTP_USER;

  if (!SMTP_HOST || !from || !CONTACT_TO_EMAIL || Boolean(SMTP_USER) !== Boolean(SMTP_PASS)
    || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Contact email configuration is incomplete");
  }

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure,
    requireTLS: !secure && process.env.SMTP_REQUIRE_TLS !== "false",
    auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  const result = await transport.sendMail({
    from,
    to: CONTACT_TO_EMAIL,
    replyTo: { name, address: email },
    subject: "New portfolio contact message",
    text: [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone}`, "", message].join("\n"),
  });

  if (!result.accepted.length || result.rejected.length) {
    throw new Error("SMTP did not accept the contact email");
  }
}
