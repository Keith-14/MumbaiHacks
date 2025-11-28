import mysql from "mysql2/promise"
import fs from "fs"
import path from "path"

// Prevent multiple pools during Next.js hot reload
const globalForPool = global as unknown as {
  mysqlPool: mysql.Pool | null
}

let pool: mysql.Pool | null = globalForPool.mysqlPool ?? null

export async function initializePool(): Promise<mysql.Pool> {
  if (pool) return pool

  const caPath = process.env.AIVEN_CA_PATH
  if (!caPath) {
    throw new Error("AIVEN_CA_PATH environment variable is not set")
  }

  const caCertPath = path.resolve(caPath)
  if (!fs.existsSync(caCertPath)) {
    throw new Error(`CA certificate not found at ${caCertPath}`)
  }

  // Read CA cert as buffer (important for SSL)
  const caCert = fs.readFileSync(caCertPath)

  pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || "3306"),
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: {
      ca: caCert,
      rejectUnauthorized: true,
    },
  }) as mysql.Pool

  // Store pool globally to avoid duplication on hot reload
  globalForPool.mysqlPool = pool

  return pool
}

export async function getConnection(): Promise<mysql.PoolConnection> {
  const connectionPool = await initializePool()
  return connectionPool.getConnection()
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end()
    pool = null
    globalForPool.mysqlPool = null
  }
}
