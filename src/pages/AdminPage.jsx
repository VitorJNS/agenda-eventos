import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { ADMIN_TOKEN_STORAGE_KEY } from "../constants/storage";
import { getAdminReservations, loginAdmin, updateAdminReservationStatus } from "../services/api";
import {
  openCustomerConfirmationEmail,
  openCustomerConfirmationWhatsApp,
} from "../services/notifications";
import { formatDateLong } from "../utils/date";

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(() => window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) || "");
  const [reservations, setReservations] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      return;
    }

    loadReservations(token).catch((error) => {
      setErrorMessage(error.message);
    });
  }, [token]);

  async function loadReservations(currentToken) {
    setIsLoading(true);

    try {
      const data = await getAdminReservations(currentToken);
      setReservations(data);
      setErrorMessage("");
    } catch (error) {
      if (error.message.includes("Token inválido") || error.message.includes("Não autenticado")) {
        handleLogout();
      }

      throw error;
    } finally {
      setIsLoading(false);
    }
  }

  async function handleLogin(event) {
    event.preventDefault();

    try {
      const data = await loginAdmin({ email: email.trim(), password: password.trim() });
      window.localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, data.token);
      setToken(data.token);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  async function handleStatusChange(id, status) {
    try {
      await updateAdminReservationStatus(id, status, token);
      await loadReservations(token);
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  function handleLogout() {
    window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
    setToken("");
    setReservations([]);
  }

  if (!token) {
    return (
      <div className="page-shell">
        <div className="topbar">
          <Link to="/" className="topbar-brand">
            Agenda Conste
          </Link>
        </div>

        <section className="reservations-panel">
          <div className="panel-heading">
            <div>
              <p className="calendar-kicker">Admin</p>
              <h2>Acesso do administrador</h2>
            </div>
          </div>

          <form className="admin-form" onSubmit={handleLogin}>
            <label>
              E-mail
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>

            <label>
              Senha
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            {errorMessage ? <p className="admin-error">{errorMessage}</p> : null}

            <button type="submit" className="primary-button">
              Entrar
            </button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="topbar">
        <Link to="/" className="topbar-brand">
          Agenda Conste
        </Link>
        <button type="button" className="secondary-button topbar-link" onClick={handleLogout}>
          Sair
        </button>
      </div>

      <section className="reservations-panel">
        <div className="panel-heading">
          <div>
            <p className="calendar-kicker">Admin</p>
            <h2>Solicitações e reservas</h2>
          </div>
        </div>

        {errorMessage ? <p className="admin-error">{errorMessage}</p> : null}

        <div className="reservation-list">
          {isLoading ? (
            <div className="empty-state">
              <p>Carregando reservas...</p>
            </div>
          ) : !reservations.length ? (
            <div className="empty-state">
              <p>Nenhuma solicitação encontrada.</p>
            </div>
          ) : (
            reservations.map((reservation) => (
              <article key={reservation.id} className="reservation-item admin-reservation-item">
                <div className="admin-reservation-header">
                  <h3>
                    {formatDateLong(reservation.dateKey)} • {reservation.eventType}
                  </h3>
                  <span className={`status-badge status-badge--${reservation.status}`}>
                    {reservation.status}
                  </span>
                </div>
                <p>
                  <strong>Cliente:</strong> {reservation.name}
                </p>
                <p>
                  <strong>Contato:</strong> {reservation.phone || "Não informado"} • {reservation.email}
                </p>
                <p>
                  <strong>Pessoas:</strong> {reservation.guests}
                </p>
                <p>
                  <strong>CPF:</strong> {reservation.cpf || "Não informado"}
                </p>
                <div className="admin-actions">
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => handleStatusChange(reservation.id, "confirmed")}
                    disabled={reservation.status === "confirmed"}
                  >
                    Confirmar
                  </button>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => handleStatusChange(reservation.id, "rejected")}
                    disabled={reservation.status === "rejected"}
                  >
                    Rejeitar
                  </button>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => openCustomerConfirmationWhatsApp(reservation)}
                    disabled={!reservation.phone}
                  >
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => openCustomerConfirmationEmail(reservation)}
                    disabled={!reservation.email}
                  >
                    E-mail
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
