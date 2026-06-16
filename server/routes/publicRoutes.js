import express from "express";

import {
  createPendingReservation,
  dateHasConfirmedReservation,
  listConfirmedReservations,
} from "../repositories/reservationsRepository.js";
import { sendReservationRequestEmail } from "../services/emailService.js";

export const publicRoutes = express.Router();

publicRoutes.get("/health", (_request, response) => {
  response.json({ ok: true });
});

publicRoutes.get("/reservations/confirmed", async (_request, response, next) => {
  try {
    const reservations = await listConfirmedReservations();
    response.json({ reservations });
  } catch (error) {
    next(error);
  }
});

publicRoutes.post("/reservations", async (request, response, next) => {
  try {
    const { dateKey, name, cpf, birthDate, phone, email, guests, eventType } = request.body;

    if (!dateKey || !name || !email || !guests || !eventType) {
      response.status(400).json({ error: "Campos obrigatórios não preenchidos." });
      return;
    }

    const hasConfirmedReservation = await dateHasConfirmedReservation(dateKey);

    if (hasConfirmedReservation) {
      response.status(409).json({ error: "Esta data já possui uma reserva confirmada." });
      return;
    }

    const reservation = await createPendingReservation({
      dateKey,
      name,
      cpf,
      birthDate,
      phone,
      email,
      guests: Number(guests),
      eventType,
    });

    await sendReservationRequestEmail(reservation);

    response.status(201).json({ reservation });
  } catch (error) {
    next(error);
  }
});
