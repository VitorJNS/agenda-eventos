export default function AdminDecisionDialog({ decision, reservation, onCancel, onConfirm, isSubmitting }) {
  if (!decision || !reservation) {
    return null;
  }

  const isConfirm = decision === "confirmed";

  return (
    <div className="admin-dialog-backdrop" role="presentation">
      <div className="admin-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-dialog-title">
        <p className="calendar-kicker">Confirmação</p>
        <h3 id="admin-dialog-title">
          {isConfirm ? "Confirmar esta reserva?" : "Rejeitar esta reserva?"}
        </h3>
        <p className="dialog-intro">
          {isConfirm
            ? "Você tem certeza que deseja confirmar esta reserva? Essa data ficará indisponível no calendário público."
            : "Você tem certeza que deseja rejeitar esta reserva? A data continuará disponível caso não exista outra reserva confirmada para o dia."}
        </p>
        <div className="reservation-item admin-dialog-summary">
          <p>
            <strong>Cliente:</strong> {reservation.name}
          </p>
          <p>
            <strong>Data:</strong> {reservation.dateKey}
          </p>
          <p>
            <strong>Evento:</strong> {reservation.eventType}
          </p>
        </div>
        <div className="dialog-actions">
          <button type="button" className="secondary-button" onClick={onCancel} disabled={isSubmitting}>
            Cancelar
          </button>
          <button type="button" className="primary-button" onClick={onConfirm} disabled={isSubmitting}>
            {isSubmitting ? "Processando..." : isConfirm ? "Sim, confirmar" : "Sim, rejeitar"}
          </button>
        </div>
      </div>
    </div>
  );
}
