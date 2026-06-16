import nodemailer from "nodemailer";

import { env } from "../config/env.js";

let transporter = null;

function hasSmtpConfig() {
  return Boolean(env.smtpHost && env.smtpPort && env.smtpUser && env.smtpPass && env.smtpFrom);
}

function getTransporter() {
  if (!hasSmtpConfig()) {
    return null;
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
      },
    });
  }

  return transporter;
}

function formatDateLong(dateKey) {
  const [year, month, day] = String(dateKey).split("-").map(Number);

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

export async function sendReservationRequestEmail(reservation) {
  const activeTransporter = getTransporter();

  if (!activeTransporter) {
    console.warn("SMTP not configured. Skipping reservation request email.");
    return false;
  }

  await activeTransporter.sendMail({
    from: env.smtpFrom,
    to: reservation.email,
    subject: `Solicitação de reserva para ${formatDateLong(reservation.dateKey)}`,
    text:
      `Olá ${reservation.name},\n\n` +
      `Sua solicitação para a data ${formatDateLong(reservation.dateKey)} foi registrada com sucesso.\n` +
      `Assim que a empresa de eventos confirmar a disponibilidade final do dia, você receberá um novo email de confirmação.\n\n` +
      `Resumo:\n` +
      `Tipo de evento: ${reservation.eventType}\n` +
      `Quantidade de pessoas: ${reservation.guests}\n\n` +
      `Atenciosamente,\nEmpresa X`,
  });

  return true;
}
