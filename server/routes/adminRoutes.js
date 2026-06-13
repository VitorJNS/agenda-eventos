import express from "express";

import { requireAdminAuth } from "../middleware/requireAdminAuth.js";
import {
  listAllReservations,
  updateReservationStatus,
} from "../repositories/reservationsRepository.js";
import { signAdminToken, validateAdminCredentials } from "../services/authService.js";

export const adminRoutes = express.Router();

adminRoutes.post("/admin/login", (request, response) => {
  const { email, password } = request.body;

  if (!validateAdminCredentials(email, password)) {
    response.status(401).json({ error: "Credenciais inválidas." });
    return;
  }

  response.json({
    token: signAdminToken(),
    admin: {
      email,
    },
  });
});

adminRoutes.get("/admin/reservations", requireAdminAuth, async (_request, response, next) => {
  try {
    const reservations = await listAllReservations();
    response.json({ reservations });
  } catch (error) {
    next(error);
  }
});

adminRoutes.patch("/admin/reservations/:id/status", requireAdminAuth, async (request, response, next) => {
  try {
    const { id } = request.params;
    const { status } = request.body;

    if (!["pending", "confirmed", "rejected"].includes(status)) {
      response.status(400).json({ error: "Status inválido." });
      return;
    }

    const reservation = await updateReservationStatus(id, status);

    if (!reservation) {
      response.status(404).json({ error: "Reserva não encontrada." });
      return;
    }

    response.json({ reservation });
  } catch (error) {
    next(error);
  }
});
