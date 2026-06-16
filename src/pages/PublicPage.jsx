import { useState } from "react";
import { Link } from "react-router-dom";

import BookingDialog from "../components/BookingDialog";
import CalendarControls from "../components/CalendarControls";
import CalendarPanel from "../components/CalendarPanel";
import Hero from "../components/Hero";
import ReservationList from "../components/ReservationList";
import Toast from "../components/Toast";
import { EMPTY_BOOKING_FORM } from "../constants/bookingForm";
import { getAvailableYears, MAX_YEAR } from "../constants/calendar";
import { OWNER_WHATSAPP_DISPLAY } from "../constants/contact";
import { useBookings } from "../hooks/useBookings";
import { useToast } from "../hooks/useToast";
import { notifyBookingRequest } from "../services/notifications";
import { getTodayDateKey, isPastDateKey } from "../utils/date";
import { maskCpf } from "../utils/formatters";

export default function PublicPage() {
  const availableYears = getAvailableYears();
  const todayDateKey = getTodayDateKey();
  const [selectedYear, setSelectedYear] = useState(availableYears[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedDate, setSelectedDate] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_BOOKING_FORM);
  const { bookings, addBooking, isLoading } = useBookings();
  const { toastMessage, showToast } = useToast();

  function openBookingDialog(dateKey) {
    if (isPastDateKey(dateKey, todayDateKey) || bookings[dateKey]) {
      return;
    }

    setFormValues(EMPTY_BOOKING_FORM);
    setSelectedDate(dateKey);
  }

  function closeDialog() {
    setSelectedDate(null);
    setFormValues(EMPTY_BOOKING_FORM);
  }

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormValues((current) => ({
      ...current,
      [name]: name === "cpf" ? value.replace(/[^\d.-]/g, "") : value,
    }));
  }

  async function handleBookingSubmit(event) {
    event.preventDefault();

    if (!selectedDate) {
      showToast("Nenhuma data foi selecionada.");
      return;
    }

    if (isPastDateKey(selectedDate, todayDateKey)) {
      showToast("Não é possível reservar datas anteriores ao dia atual.");
      closeDialog();
      return;
    }

    if (bookings[selectedDate]) {
      showToast("Esta data já possui uma reserva confirmada.");
      closeDialog();
      return;
    }

    try {
      const booking = await addBooking({
        dateKey: selectedDate,
        name: formValues.name.trim(),
        cpf: maskCpf(formValues.cpf.trim()),
        birthDate: formValues.birthDate,
        phone: formValues.phone.trim(),
        email: formValues.email.trim(),
        guests: Number(formValues.guests),
        eventType: formValues.eventType.trim(),
      });

      notifyBookingRequest(booking);
      showToast(
        `Solicitação enviada para análise. O WhatsApp de teste (${OWNER_WHATSAPP_DISPLAY}) foi preparado e o e-mail de confirmação será enviado ao cliente pelo sistema.`
      );
      closeDialog();
    } catch (error) {
      showToast(error.message);
    }
  }

  return (
    <>
      <div className="page-shell">
        <div className="topbar">
          <Link to="/" className="topbar-brand">
            Agenda Conste
          </Link>
          <Link to="/admin" className="secondary-button topbar-link">
            Área do administrador
          </Link>
        </div>

        <Hero firstAvailableYear={availableYears[0]} maxYear={MAX_YEAR} />

        <main>
          <CalendarControls
            availableYears={availableYears}
            selectedYear={selectedYear}
            selectedMonth={selectedMonth}
            onYearChange={setSelectedYear}
            onMonthChange={setSelectedMonth}
          />

          <CalendarPanel
            selectedYear={selectedYear}
            selectedMonth={selectedMonth}
            bookings={bookings}
            todayDateKey={todayDateKey}
            onDateSelect={openBookingDialog}
          />

          <ReservationList bookings={bookings} isLoading={isLoading} />
        </main>
      </div>

      <BookingDialog
        selectedDate={selectedDate}
        formValues={formValues}
        onClose={closeDialog}
        onSubmit={handleBookingSubmit}
        onInputChange={handleInputChange}
      />

      <Toast message={toastMessage} />
    </>
  );
}
