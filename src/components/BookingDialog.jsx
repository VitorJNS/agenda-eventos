import { useEffect, useRef } from "react";

import { formatDateLong } from "../utils/date";

export default function BookingDialog({
  selectedDate,
  formValues,
  onClose,
  onSubmit,
  onInputChange,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (selectedDate && !dialog.open) {
      dialog.showModal();
    }

    if (!selectedDate && dialog.open) {
      dialog.close();
    }
  }, [selectedDate]);

  return (
    <dialog ref={dialogRef} className="booking-dialog" onClose={onClose}>
      <form className="booking-form" onSubmit={onSubmit}>
        <div className="dialog-header">
          <div>
            <p className="calendar-kicker">Confirmar data</p>
            <h3>{selectedDate ? formatDateLong(selectedDate) : ""}</h3>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Fechar">
            x
          </button>
        </div>

        <p className="dialog-intro">
          Deseja realmente agendar este dia? Preencha os dados abaixo para registrar a solicitação.
        </p>

        <div className="form-grid">
          <label>
            Nome completo
            <input name="name" type="text" value={formValues.name} onChange={onInputChange} required />
          </label>

          <label>
            CPF
            <input
              name="cpf"
              type="text"
              inputMode="numeric"
              maxLength="14"
              value={formValues.cpf}
              onChange={onInputChange}
              required
            />
          </label>

          <label>
            Data de nascimento
            <input
              name="birthDate"
              type="date"
              value={formValues.birthDate}
              onChange={onInputChange}
              required
            />
          </label>

          <label>
            Telefone
            <input name="phone" type="tel" value={formValues.phone} onChange={onInputChange} required />
          </label>

          <label>
            E-mail
            <input name="email" type="email" value={formValues.email} onChange={onInputChange} required />
          </label>

          <label>
            Quantidade de pessoas
            <input
              name="guests"
              type="number"
              min="1"
              max="5000"
              value={formValues.guests}
              onChange={onInputChange}
              required
            />
          </label>

          <label className="full-width">
            Tipo do evento
            <input
              name="eventType"
              type="text"
              placeholder="Ex.: casamento, aniversário, confraternização"
              value={formValues.eventType}
              onChange={onInputChange}
              required
            />
          </label>
        </div>

        <div className="dialog-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="primary-button">
            Confirmar solicitação
          </button>
        </div>
      </form>
    </dialog>
  );
}
