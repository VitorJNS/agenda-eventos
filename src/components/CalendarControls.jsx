import { MONTH_NAMES } from "../constants/calendar";

export default function CalendarControls({
  availableYears,
  selectedYear,
  selectedMonth,
  onYearChange,
  onMonthChange,
}) {
  return (
    <section className="controls">
      <div>
        <label htmlFor="year-select">Ano</label>
        <select
          id="year-select"
          aria-label="Selecionar ano"
          value={selectedYear}
          onChange={(event) => onYearChange(Number(event.target.value))}
        >
          {availableYears.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="month-select">Mês</label>
        <select
          id="month-select"
          aria-label="Selecionar mês"
          value={selectedMonth}
          onChange={(event) => onMonthChange(Number(event.target.value))}
        >
          {MONTH_NAMES.map((month, index) => (
            <option key={month} value={index}>
              {month}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}
