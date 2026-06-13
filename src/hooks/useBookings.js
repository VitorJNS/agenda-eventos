import { useEffect, useState } from "react";

import { createReservation, getConfirmedReservations } from "../services/api";

export function useBookings() {
  const [confirmedReservations, setConfirmedReservations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    refreshBookings().catch((error) => {
      console.error(error);
    });
  }, []);

  const bookings = confirmedReservations.reduce((accumulator, reservation) => {
    accumulator[reservation.dateKey] = reservation;
    return accumulator;
  }, {});

  async function refreshBookings() {
    setIsLoading(true);

    try {
      const reservations = await getConfirmedReservations();
      setConfirmedReservations(reservations);
    } finally {
      setIsLoading(false);
    }
  }

  async function addBooking(booking) {
    return createReservation(booking);
  }

  return {
    bookings,
    addBooking,
    confirmedReservations,
    isLoading,
    refreshBookings,
  };
}
