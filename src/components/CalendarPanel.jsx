import { MONTH_NAMES, WEEKDAY_NAMES } from "../constants/calendar";
import { getMonthMeta, isPastDateKey, toDateKey } from "../utils/date";

export default function CalendarPanel({
  selectedYear,
  selectedMonth,
  bookings,
  todayDateKey,
  onDateSelect,
}) {
  const { daysInMonth, startWeekday } = getMonthMeta(selectedYear, selectedMonth);
  const monthLabel = `${MONTH_NAMES[selectedMonth]} de ${selectedYear}`;
  const monthKeyPrefix = `${selectedYear}-${String(selectedMonth + 1).padStart(2, "0")}`;
  const monthBookings = Object.values(bookings).filter((booking) =>
    String(booking?.dateKey || "").startsWith(monthKeyPrefix)
  );

  return (
    <section className="calendar-panel">
      <div className="calendar-header">
        <div>
          <p className="calendar-kicker">Agenda mensal</p>
          <h2>{monthLabel}</h2>
        </div>
        <p className="calendar-summary">{monthBookings.length} data(s) reservada(s) neste mês.</p>
      </div>

      <div className="weekday-row">
        {WEEKDAY_NAMES.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="calendar-grid">
        {Array.from({ length: startWeekday }).map((_, index) => (
          <div key={`empty-${index}`} className="day-card--empty"></div>
        ))}

        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = index + 1;
          const date = new Date(selectedYear, selectedMonth, day);
          const dateKey = toDateKey(date);
          const booking = bookings[dateKey];
          const isPastDate = isPastDateKey(dateKey, todayDateKey);
          const isBlocked = Boolean(booking) || isPastDate;

          return (
            <button
              key={dateKey}
              type="button"
              className={`day-card ${isBlocked ? "is-reserved" : ""}`}
              disabled={isBlocked}
              onClick={() => onDateSelect(dateKey)}
            >
              <span className="day-number">{day}</span>
              <span className="day-status">
                {booking ? "Reservado" : isPastDate ? "Indisponível" : "Disponível"}
              </span>
              <span className="day-meta">
                {booking
                  ? `Evento: ${booking.eventType}`
                  : isPastDate
                    ? "Data anterior ao dia atual"
                    : "Clique para solicitar"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
