import { formatDateLong } from "../utils/date";

export default function ReservationList({ bookings, isLoading }) {
  const sortedBookings = Object.values(bookings).sort((left, right) => left.dateKey.localeCompare(right.dateKey));

  return (
    <section className="reservations-panel">
      <div className="panel-heading">
        <div>
          <p className="calendar-kicker">Datas confirmadas</p>
          <h2>Reservas já confirmadas no sistema</h2>
        </div>
      </div>

      <div className="reservation-list">
        {isLoading ? (
          <div className="empty-state">
            <p>Carregando reservas confirmadas...</p>
          </div>
        ) : !sortedBookings.length ? (
          <div className="empty-state">
            <p>Nenhuma reserva confirmada foi encontrada.</p>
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
                <strong>Contato:</strong> {booking.phone || "Não informado"} • {booking.email}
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
