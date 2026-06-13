import { useEffect, useState } from "react";

const STORAGE_KEY = "conste-event-bookings";

function loadBookings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    console.error(error);
    return {};
  }
}

export function useBookings() {
  const [bookings, setBookings] = useState(() => loadBookings());

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }, [bookings]);

  function addBooking(booking) {
    setBookings((current) => ({
      ...current,
      [booking.dateKey]: booking,
    }));
  }

  function clearBookings() {
    setBookings({});
  }

  return {
    bookings,
    addBooking,
    clearBookings,
  };
}
