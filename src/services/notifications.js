import { OWNER_WHATSAPP } from "../constants/contact";
import { formatDateLong } from "../utils/date";

export function notifyBookingRequest(booking) {
  const formattedDate = formatDateLong(booking.dateKey);
  const whatsappMessage = `Ola meu nome é ${booking.name}. Estou agendando a data: ${formattedDate}. Aguardo um retorno de confirmaçao.`;
  const emailSubject = `Solicitacao de reserva para ${formattedDate}`;
  const emailBody =
    `Olá ${booking.name},%0D%0A%0D%0A` +
    `Sua solicitação para a data ${formattedDate} foi registrada com sucesso.%0D%0A` +
    `Assim que a empresa de eventos confirmar a disponibilidade final do dia, você receberá um novo email de confirmação.%0D%0A%0D%0A` +
    `Resumo:%0D%0A` +
    `Tipo de evento: ${booking.eventType}%0D%0A` +
    `Quantidade de pessoas: ${booking.guests}%0D%0A%0D%0A` +
    `Atenciosamente,%0D%0AEmpresa X`;

  window.open(`https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`, "_blank", "noopener");
  window.location.href = `mailto:${encodeURIComponent(booking.email)}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${emailBody}`;
}

export function openCustomerConfirmationWhatsApp(reservation) {
  if (!reservation.phone) {
    return;
  }

  const digits = reservation.phone.replace(/\D/g, "");

  if (!digits) {
    return;
  }

  const message = `Olá ${reservation.name}, sua reserva para ${formatDateLong(
    reservation.dateKey
  )} foi confirmada pela empresa de eventos.`;

  window.open(`https://wa.me/${digits}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

export function openCustomerConfirmationEmail(reservation) {
  if (!reservation.email) {
    return;
  }

  const subject = `Confirmação da sua reserva em ${formatDateLong(reservation.dateKey)}`;
  const body =
    `Olá ${reservation.name},%0D%0A%0D%0A` +
    `Sua reserva para ${formatDateLong(reservation.dateKey)} foi confirmada.%0D%0A` +
    `Tipo do evento: ${reservation.eventType}%0D%0A` +
    `Quantidade de pessoas: ${reservation.guests}%0D%0A%0D%0A` +
    `Aguardamos você.%0D%0AEmpresa X`;

  window.location.href = `mailto:${encodeURIComponent(reservation.email)}?subject=${encodeURIComponent(
    subject
  )}&body=${body}`;
}
