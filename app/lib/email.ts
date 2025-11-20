import nodemailer from 'nodemailer';

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  SMTP_SECURE,
} = process.env;

const isSmtpConfigured =
  SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS;

export const transporter = isSmtpConfigured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    })
  : null;

interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendEmail(options: SendEmailOptions) {
  if (!transporter) {
    throw new Error('Email service not configured');
  }

  const { to, subject, html, replyTo } = options;

  await transporter.sendMail({
    from: 'NotTech Website <website@nottechltd.com>',
    to,
    subject,
    html,
    replyTo,
  });
}


