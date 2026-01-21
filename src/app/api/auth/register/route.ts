import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import User from "@/models/User"
import { connectDB } from "@/lib/db"

export async function POST(req: Request) {
  const { email, password } = await req.json()

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password required" },
      { status: 400 }
    )
  }

  await connectDB()

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return NextResponse.json(
      { error: "User already exists" },
      { status: 409 }
    )
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  await User.create({
    email,
    password: hashedPassword,
  })

  return NextResponse.json({ success: true }, { status: 201 })
}
