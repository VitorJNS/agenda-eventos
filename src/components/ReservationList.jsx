import { formatDateLong } from "../utils/date";

export default function ReservationList({ bookings, onClear }) {
  const sortedBookings = Object.values(bookings).sort((left, right) => left.dateKey.localeCompare(right.dateKey));

  return (
    <section className="reservations-panel">
      <div className="panel-heading">
        <div>
          <p className="calendar-kicker">Reservas registradas</p>
          <h2>Solicitações salvas neste navegador</h2>
        </div>
        <button type="button" className="secondary-button" onClick={onClear}>
          Limpar demonstrador
        </button>
      </div>

      <div className="reservation-list">
        {!sortedBookings.length ? (
          <div className="empty-state">
            <p>Nenhuma reserva foi feita ainda neste demonstrador.</p>
          </div>
        ) : (
          sortedBookings.map((booking) => (
            <article key={booking.dateKey} className="reservation-item">
              <h3>
                {formatDateLong(booking.dateKey)} • {booking.eventType}
              </h3>
              <p>
                <strong>Cliente:</strong> {booking.name}
              </p>
              <p>
                <strong>Contato:</strong> {booking.phone} • {booking.email}
              </p>
              <p>
                <strong>Quantidade de pessoas:</strong> {booking.guests}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
