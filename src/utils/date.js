export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function normalizeDateKey(value) {
  if (!value) {
    return "";
  }

  if (value instanceof Date) {
    return toDateKey(value);
  }

  const stringValue = String(value);
  const isoMatch = stringValue.match(/^(\d{4}-\d{2}-\d{2})/);

  if (isoMatch) {
    return isoMatch[1];
  }

  const parsed = new Date(stringValue);

  if (!Number.isNaN(parsed.getTime())) {
    return toDateKey(parsed);
  }

  return stringValue;
}

export function getTodayDateKey() {
  return toDateKey(new Date());
}

export function formatDateLong(dateKey) {
  const normalizedDateKey = normalizeDateKey(dateKey);
  const [year, month, day] = normalizedDateKey.split("-").map(Number);

  if (!year || !month || !day) {
    return String(dateKey || "");
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function isPastDateKey(dateKey, todayDateKey) {
  return normalizeDateKey(dateKey) < normalizeDateKey(todayDateKey);
}

export function getMonthMeta(selectedYear, selectedMonth) {
  const firstDay = new Date(selectedYear, selectedMonth, 1);

  return {
    firstDay,
    daysInMonth: new Date(selectedYear, selectedMonth + 1, 0).getDate(),
    startWeekday: firstDay.getDay(),
  };
}
