export default function Hero({ firstAvailableYear, maxYear }) {
  return (
    <header className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Demonstrador</p>
        <h1>Agenda de reservas para a empresa X</h1>
        <p className="hero-text">
          Consulte datas de <strong>{firstAvailableYear}</strong> até <strong>{maxYear}</strong>,
          escolha um dia disponível e envie sua solicitação de evento em poucos passos.
        </p>
      </div>

      <div className="hero-card">
        <p className="hero-card-label">Status da agenda</p>
        <div className="legend">
          <span>
            <i className="legend-dot legend-dot--available"></i> Disponível
          </span>
          <span>
            <i className="legend-dot legend-dot--reserved"></i> Reservado
          </span>
        </div>
        <p className="hero-card-note">
          Cada data aceita apenas um evento. Dias reservados ficam bloqueados automaticamente.
        </p>
      </div>
    </header>
  );
}
