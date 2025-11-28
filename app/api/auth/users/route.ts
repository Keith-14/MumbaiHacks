import { getConnection } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  let connection = null

  try {
    connection = await getConnection()

    const [rows] = await connection.execute(`
      SELECT 
        u.id,
        u.name,
        u.email,
        u.created_at,
        fp.initial_balance,
        fp.avg_monthly_income,
        fp.income_frequency,
        fp.currency
      FROM users u
      LEFT JOIN financial_profiles fp ON u.id = fp.user_id
      ORDER BY u.created_at DESC
    `)

    return NextResponse.json({ ok: true, data: rows })
  } catch (error) {
    console.error("[Fetch Users Error]:", error)
    return NextResponse.json({ ok: false, error: "Failed to fetch users" }, { status: 500 })
  } finally {
    if (connection) {
      await connection.release()
    }
  }
}
