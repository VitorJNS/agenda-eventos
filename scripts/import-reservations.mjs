import path from "node:path";
import { fileURLToPath } from "node:url";

import dotenv from "dotenv";
import pg from "pg";
import xlsx from "xlsx";

dotenv.config();

const { Pool } = pg;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultFile = path.resolve(__dirname, "../reservas.xlsx");
const inputFile = process.argv[2] ? path.resolve(process.argv[2]) : defaultFile;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing in .env");
}

const workbook = xlsx.readFile(inputFile);
const sheetName = workbook.SheetNames[0];
const rows = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], {
  raw: true,
  defval: "",
});

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL.includes("localhost")
    ? false
    : {
        rejectUnauthorized: false,
      },
});

function normalizeDate(value) {
  if (!value) {
    return null;
  }

  if (typeof value === "number") {
    const parsed = xlsx.SSF.parse_date_code(value);
    const month = String(parsed.m).padStart(2, "0");
    const day = String(parsed.d).padStart(2, "0");
    return `${parsed.y}-${month}-${day}`;
  }

  if (typeof value === "string") {
    const normalized = value.trim();
    const brazilianDateMatch = normalized.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

    if (brazilianDateMatch) {
      const [, day, month, year] = brazilianDateMatch;
      return `${year}-${month}-${day}`;
    }
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

try {
  for (const row of rows) {
    const dateKey = normalizeDate(row.Data);

    if (!dateKey) {
      continue;
    }

    await pool.query(
      `
        insert into reservations (
          date_key,
          name,
          guests,
          event_type,
          email,
          status,
          source,
          confirmed_at
        )
        values ($1, $2, $3, $4, $5, 'confirmed', 'excel_import', now())
        on conflict do nothing
      `,
      [
        dateKey,
        row["Nome do reservante"] || "Sem nome informado",
        Number(row.pessoas || 0) || 1,
        row.evento || "Evento",
        "importacao@empresa-x.local",
      ]
    );
  }

  console.log(`Import completed from ${inputFile}`);
} finally {
  await pool.end();
}
