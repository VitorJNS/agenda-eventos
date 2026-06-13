export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getTodayDateKey() {
  return toDateKey(new Date());
}

export function formatDateLong(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function isPastDateKey(dateKey, todayDateKey) {
  return dateKey < todayDateKey;
}

export function getMonthMeta(selectedYear, selectedMonth) {
  const firstDay = new Date(selectedYear, selectedMonth, 1);

  return {
    firstDay,
    daysInMonth: new Date(selectedYear, selectedMonth + 1, 0).getDate(),
    startWeekday: firstDay.getDay(),
  };
}
