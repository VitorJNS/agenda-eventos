export const MAX_YEAR = 2030;

export const MONTH_NAMES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export const WEEKDAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function getAvailableYears() {
  const currentYear = new Date().getFullYear();

  return Array.from({ length: Math.max(MAX_YEAR - currentYear + 1, 1) }, (_, index) => currentYear + index);
}
