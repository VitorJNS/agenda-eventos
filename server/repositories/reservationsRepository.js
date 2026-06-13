import { pool } from "../db/pool.js";

function normalizeDateKey(value) {
  if (!value) {
    return "";
  }

  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  const stringValue = String(value);
  const isoMatch = stringValue.match(/^(\d{4}-\d{2}-\d{2})/);

  if (isoMatch) {
    return isoMatch[1];
  }

  const parsed = new Date(stringValue);

  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }

  return stringValue;
}

function mapReservation(row) {
  return {
    id: row.id,
    dateKey: normalizeDateKey(row.date_key),
    name: row.name,
    cpf: row.cpf,
    birthDate: normalizeDateKey(row.birth_date),
    phone: row.phone,
    email: row.email,
    guests: row.guests,
    eventType: row.event_type,
    status: row.status,
    source: row.source,
    adminNotes: row.admin_notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    confirmedAt: row.confirmed_at,
    rejectedAt: row.rejected_at,
  };
}

export async function listConfirmedReservations() {
  const result = await pool.query(
    `
      select *
      from reservations
      where status = 'confirmed'
      order by date_key asc
    `
  );

  return result.rows.map(mapReservation);
}

export async function createPendingReservation(input) {
  const result = await pool.query(
    `
      insert into reservations (
        date_key,
        name,
        cpf,
        birth_date,
        phone,
        email,
        guests,
        event_type,
        status,
        source
      )
      values ($1, $2, $3, $4, $5, $6, $7, $8, 'pending', 'site_form')
      returning *
    `,
    [
      input.dateKey,
      input.name,
      input.cpf || null,
      input.birthDate || null,
      input.phone || null,
      input.email,
      input.guests,
      input.eventType,
    ]
  );

  return mapReservation(result.rows[0]);
}

export async function dateHasConfirmedReservation(dateKey) {
  const result = await pool.query(
    `
      select 1
      from reservations
      where date_key = $1
        and status = 'confirmed'
      limit 1
    `,
    [dateKey]
  );

  return Boolean(result.rowCount);
}

export async function listAllReservations() {
  const result = await pool.query(
    `
      select *
      from reservations
      order by
        case status
          when 'pending' then 1
          when 'confirmed' then 2
          when 'rejected' then 3
          else 4
        end,
        date_key asc,
        created_at desc
    `
  );

  return result.rows.map(mapReservation);
}

export async function updateReservationStatus(id, status) {
  const client = await pool.connect();

  try {
    await client.query("begin");

    const currentReservationResult = await client.query(
      `
        select *
        from reservations
        where id = $1
        limit 1
      `,
      [id]
    );

    if (!currentReservationResult.rowCount) {
      await client.query("rollback");
      return null;
    }

    const currentReservation = currentReservationResult.rows[0];

    if (status === "confirmed") {
      const conflictResult = await client.query(
        `
          select 1
          from reservations
          where date_key = $1
            and status = 'confirmed'
            and id <> $2
          limit 1
        `,
        [currentReservation.date_key, id]
      );

      if (conflictResult.rowCount) {
        throw new Error("Já existe uma reserva confirmada para esta data.");
      }
    }

    const updateResult = await client.query(
      `
        update reservations
        set
          status = $2,
          confirmed_at = case when $2 = 'confirmed' then now() else confirmed_at end,
          rejected_at = case when $2 = 'rejected' then now() else rejected_at end,
          updated_at = now()
        where id = $1
        returning *
      `,
      [id, status]
    );

    if (status === "confirmed") {
      await client.query(
        `
          update reservations
          set
            status = 'rejected',
            rejected_at = now(),
            updated_at = now()
          where date_key = $1
            and status = 'pending'
            and id <> $2
        `,
        [currentReservation.date_key, id]
      );
    }

    await client.query("commit");

    return mapReservation(updateResult.rows[0]);
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
}
