import { useState } from "react";

import BookingDialog from "./components/BookingDialog";
import CalendarControls from "./components/CalendarControls";
import CalendarPanel from "./components/CalendarPanel";
import Hero from "./components/Hero";
import ReservationList from "./components/ReservationList";
import Toast from "./components/Toast";
import { EMPTY_BOOKING_FORM } from "./constants/bookingForm";
import { getAvailableYears, MAX_YEAR } from "./constants/calendar";
import { OWNER_WHATSAPP_DISPLAY } from "./constants/contact";
import { useBookings } from "./hooks/useBookings";
import { useToast } from "./hooks/useToast";
import { notifyBookingRequest } from "./services/notifications";
import { getTodayDateKey, isPastDateKey } from "./utils/date";
import { maskCpf } from "./utils/formatters";

function App() {
  const availableYears = getAvailableYears();
  const todayDateKey = getTodayDateKey();
  const [selectedYear, setSelectedYear] = useState(availableYears[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedDate, setSelectedDate] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_BOOKING_FORM);
  const { bookings, addBooking, clearBookings: resetBookings } = useBookings();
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

  function handleBookingSubmit(event) {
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
      showToast("Esta data não está mais disponível.");
      closeDialog();
      return;
    }

    const booking = {
      dateKey: selectedDate,
      name: formValues.name.trim(),
      cpf: maskCpf(formValues.cpf.trim()),
      birthDate: formValues.birthDate,
      phone: formValues.phone.trim(),
      email: formValues.email.trim(),
      guests: formValues.guests,
      eventType: formValues.eventType.trim(),
      createdAt: new Date().toISOString(),
    };

    addBooking(booking);
    notifyBookingRequest(booking);
    showToast(
      `Solicitação salva. O WhatsApp de teste (${OWNER_WHATSAPP_DISPLAY}) foi preparado e o email do cliente foi gerado.`
    );
    closeDialog();
  }

  return (
    <>
      <div className="page-shell">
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

          <ReservationList bookings={bookings} onClear={clearBookingsPrompt} />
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

  function clearBookingsPrompt() {
    const confirmed = window.confirm(
      "Deseja limpar todas as reservas salvas neste navegador? Esta ação afeta apenas o demonstrador local."
    );

    if (!confirmed) {
      return;
    }

    resetBookings();
    showToast("Reservas locais removidas com sucesso.");
  }
}

export default App;
