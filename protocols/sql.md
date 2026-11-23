---
id: "sql"
name: "SQL"
version: "SQL:2023 (ISO/IEC 9075:2023)"
domain: "databases"
status: "stable"
intents:
  - "relational-databases"
  - "database-query"
official_spec_url: "https://www.iso.org/standard/76583.html"
schema_url: "https://www.iso.org/standard/76583.html"
validator_cli: "sqlfluff lint query.sql"
must_rules:
  - "MUST use parameterized queries or prepared statements for every value that comes from outside the program."
  - "MUST declare a primary key on every table and use foreign keys to enforce relationships."
  - "MUST write explicit column lists in INSERT and SELECT statements instead of SELECT *."
  - "MUST wrap multi-statement updates that must succeed or fail together in a transaction with explicit COMMIT or ROLLBACK."
must_not_rules:
  - "MUST NOT concatenate user input into SQL text; that is how SQL injection happens."
  - "MUST NOT use SELECT * in production code; schema changes will silently change the result shape."
  - "MUST NOT rely on the physical order of rows without an ORDER BY clause."
  - "MUST NOT store dates, numbers, or JSON as plain text when a typed column exists."
---

# SQL SQL:2023 (ISO/IEC 9075:2023)

Structured Query Language, the ISO/IEC standard language for relational databases (ISO/IEC 9075:2023). It defines how to create tables, query rows, and manage transactions. Use it for all relational data access, and keep vendor-specific extensions out of portable code.

```ts
// Canonical SQL:2023 usage: DDL with keys, parameterized DML, and an explicit transaction.
export const createTables = `
CREATE TABLE users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  email VARCHAR(320) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users (id),
  total NUMERIC(12, 2) NOT NULL CHECK (total >= 0)
);
`;

export interface Db {
  query(text: string, params: unknown[]): Promise<{ rows: Record<string, unknown>[] }>;
}

export async function createOrder(db: Db, userId: number, total: number): Promise<Record<string, unknown>> {
  await db.query("BEGIN", []);
  try {
    const { rows } = await db.query(
      "INSERT INTO orders (user_id, total) VALUES ($1, $2) RETURNING id, user_id, total",
      [userId, total],
    );
    await db.query("COMMIT", []);
    return rows[0];
  } catch (err) {
    await db.query("ROLLBACK", []);
    throw err;
  }
}

export async function listUsers(db: Db): Promise<Record<string, unknown>[]> {
  const { rows } = await db.query("SELECT id, name, email FROM users ORDER BY name ASC", []);
  return rows;
}
```

## Sources / Citations

- Official spec: https://www.iso.org/standard/76583.html
- Maintainer / standards body: ISO/IEC
- Version: SQL:2023 (ISO/IEC 9075:2023)
