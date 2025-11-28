import { getConnection, initializePool, closePool } from "@/lib/db"
import fs from "fs"
import path from "path"

async function runMigrations() {
  let connection = null

  try {
    console.log("Initializing database pool...")
    await initializePool()

    connection = await getConnection()
    console.log("Database connection established!")

    const migrationPath = path.resolve("migrations/001_init_schema.sql")
    const migrationSQL = fs.readFileSync(migrationPath, "utf-8")

    const statements = migrationSQL
      .split(";")
      .map((stmt) => stmt.trim())
      .filter((stmt) => stmt.length > 0)

    for (const statement of statements) {
      console.log(`Executing: ${statement.substring(0, 50)}...`)
      await connection.execute(statement)
    }

    console.log("✓ Migrations completed successfully!")
  } catch (error) {
    console.error("✗ Migration failed:", error)
    process.exit(1)
  } finally {
    if (connection) {
      await connection.release()
    }
    await closePool()
  }
}

runMigrations()
