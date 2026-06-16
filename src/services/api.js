import { normalizeDateKey } from "../utils/date";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

function normalizeReservation(reservation) {
  return {
    id: reservation?.id ?? "",
    dateKey: normalizeDateKey(reservation?.dateKey),
    name: String(reservation?.name ?? ""),
    cpf: reservation?.cpf ? String(reservation.cpf) : "",
    birthDate: normalizeDateKey(reservation?.birthDate),
    phone: reservation?.phone ? String(reservation.phone) : "",
    email: reservation?.email ? String(reservation.email) : "",
    guests: reservation?.guests ?? 0,
    eventType: String(reservation?.eventType ?? ""),
    status: reservation?.status ? String(reservation.status) : "",
    source: reservation?.source ? String(reservation.source) : "",
    adminNotes: reservation?.adminNotes ? String(reservation.adminNotes) : "",
    createdAt: reservation?.createdAt ?? null,
    updatedAt: reservation?.updatedAt ?? null,
    confirmedAt: reservation?.confirmedAt ?? null,
    rejectedAt: reservation?.rejectedAt ?? null,
  };
}

async function performFetch(baseUrl, path, options) {
  const mergedHeaders = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: mergedHeaders,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Falha na comunicação com a API.");
  }

  return data;
}

async function request(path, options = {}) {
  try {
    return await performFetch(API_BASE_URL, path, options);
  } catch (error) {
    const canRetryWithRelativePath =
      API_BASE_URL &&
      typeof window !== "undefined" &&
      window.location.protocol !== "file:" &&
      error instanceof TypeError;

    if (canRetryWithRelativePath) {
      return performFetch("", path, options);
    }

    if (error instanceof TypeError) {
      throw new Error(
        "Não foi possível conectar com a API. Verifique se o backend está rodando com npm run dev ou npm run dev:api."
      );
    }

    throw error;
  }
}

export async function getConfirmedReservations() {
  const data = await request("/api/reservations/confirmed");
  return Array.isArray(data.reservations) ? data.reservations.map(normalizeReservation) : [];
}

export async function createReservation(payload) {
  const data = await request("/api/reservations", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return normalizeReservation(data.reservation);
}

export async function loginAdmin(payload) {
  return request("/api/admin/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getAdminReservations(token) {
  const data = await request("/api/admin/reservations", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return Array.isArray(data.reservations) ? data.reservations.map(normalizeReservation) : [];
}

export async function updateAdminReservationStatus(id, status, token) {
  const data = await request(`/api/admin/reservations/${id}/status`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  return normalizeReservation(data.reservation);
}
