import { OWNER_WHATSAPP } from "../constants/contact";
import { formatDateLong } from "../utils/date";

export function notifyBookingRequest(booking) {
  const formattedDate = formatDateLong(booking.dateKey);
  const whatsappMessage = `Ola meu nome é ${booking.name}. Estou agendando a data: ${formattedDate}. Aguardo um retorno de confirmaçao.`;

  window.open(`https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`, "_blank", "noopener");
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
