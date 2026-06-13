import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "Erro inesperado na interface.",
    };
  }

  componentDidCatch(error) {
    console.error("UI crash caught by ErrorBoundary:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-shell">
          <section className="reservations-panel">
            <div className="panel-heading">
              <div>
                <p className="calendar-kicker">Erro</p>
                <h2>A interface encontrou um problema</h2>
              </div>
            </div>
            <div className="empty-state">
              <p>{this.state.message}</p>
              <p>Atualize a página. Se o problema continuar, me envie essa mensagem.</p>
            </div>
          </section>
        </div>
      );
    }

    return this.props.children;
  }
}
