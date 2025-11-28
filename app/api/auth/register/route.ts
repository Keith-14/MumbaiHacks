import { getConnection, initializePool } from "@/lib/db"
import { registerSchema } from "@/lib/validation"
import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

await initializePool()

interface RegisterResponse {
  ok: boolean
  userId?: number
  profileId?: number
  error?: string
}

export async function POST(req: NextRequest): Promise<NextResponse<RegisterResponse>> {
  let connection = null

  try {
    const body = await req.json()
    const validatedData = registerSchema.parse(body)

    connection = await getConnection()

    const [existingUsers] = await connection.execute("SELECT id FROM users WHERE email = ?", [validatedData.email])

    let userId: number

    if (Array.isArray(existingUsers) && existingUsers.length > 0) {
      userId = (existingUsers[0] as { id: number }).id
    } else {
      const [result] = await connection.execute("INSERT INTO users (name, email) VALUES (?, ?)", [
        validatedData.name,
        validatedData.email,
      ])
      userId = (result as any).insertId
    }

    const [existingProfile] = await connection.execute("SELECT id FROM financial_profiles WHERE user_id = ?", [userId])

    let profileId: number

    if (Array.isArray(existingProfile) && existingProfile.length > 0) {
      profileId = (existingProfile[0] as { id: number }).id
      await connection.execute(
        `UPDATE financial_profiles 
         SET initial_balance = ?, avg_monthly_income = ?, income_frequency = ?, currency = ?, updated_at = CURRENT_TIMESTAMP
         WHERE user_id = ?`,
        [
          validatedData.initial_balance,
          validatedData.avg_monthly_income,
          validatedData.income_frequency,
          validatedData.currency,
          userId,
        ],
      )
    } else {
      const [profileResult] = await connection.execute(
        `INSERT INTO financial_profiles 
         (user_id, initial_balance, avg_monthly_income, income_frequency, currency) 
         VALUES (?, ?, ?, ?, ?)`,
        [
          userId,
          validatedData.initial_balance,
          validatedData.avg_monthly_income,
          validatedData.income_frequency,
          validatedData.currency,
        ],
      )
      profileId = (profileResult as any).insertId
    }

    return NextResponse.json({ ok: true, userId, profileId }, { status: 201 })
  } catch (error) {
    console.error("[Register API Error]:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json({ ok: false, error: `Validation error: ${error.errors[0].message}` }, { status: 400 })
    }

    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 })
  } finally {
    if (connection) {
      await connection.release()
    }
  }
}
