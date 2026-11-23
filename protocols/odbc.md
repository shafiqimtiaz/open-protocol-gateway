---
id: "odbc"
name: "ODBC"
version: "3.8"
domain: "databases"
status: "stable"
intents:
  - "database-connectivity"
  - "sql-access"
official_spec_url: "https://learn.microsoft.com/en-us/sql/odbc/reference/odbc-programmer-s-reference"
schema_url: "https://learn.microsoft.com/en-us/sql/odbc/reference/odbc-programmer-s-reference"
validator_cli: "isql -v my-dsn"
must_rules:
  - "MUST allocate an environment handle and set the ODBC version attribute before allocating a connection handle."
  - "MUST use SQLBindParameter for all user supplied values instead of concatenating them into SQL text."
  - "MUST check the return code of every ODBC function call and read diagnostics with SQLGetDiagRec on failure."
  - "MUST free handles in reverse order (statement, connection, environment) when done."
must_not_rules:
  - "MUST NOT share a single connection handle across threads without synchronization."
  - "MUST NOT assume a driver supports a feature; check it with SQLGetInfo and SQLGetFunctions first."
  - "MUST NOT hardcode a driver name in a connection string when a DSN is the portable choice."
  - "MUST NOT ignore SQL_SUCCESS_WITH_INFO; it signals truncation or a warning worth reading."
---

# ODBC 3.8

Open Database Connectivity, the standard C API for accessing SQL data sources through drivers. Applications talk to the Driver Manager, drivers talk to the database, and the same code works across vendors. Use it when one application must query many different databases through a single API.

```ts
import odbc from "odbc";

// Canonical ODBC flow: connect by DSN, run a parameterized query, then close.
export async function listUsers(dsn: string): Promise<unknown[]> {
  const connection = await odbc.connect(`DSN=${dsn}`);
  try {
    // Values are bound as parameters, never concatenated into the SQL text.
    const result = await connection.query("SELECT id, name FROM users WHERE active = ?", [1]);
    return result as unknown[];
  } finally {
    await connection.close();
  }
}
```

## Sources / Citations

- Official spec: https://learn.microsoft.com/en-us/sql/odbc/reference/odbc-programmer-s-reference
- Maintainer / standards body: Microsoft / ISO/IEC
- Version: 3.8
