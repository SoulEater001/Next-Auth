import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'
import User from "@/models/User"
import { connectDB } from "@/lib/db"

export async function POST(req: Request) {
  const { email, password } = await req.json()
  await connectDB()

  const user = await User.findOne({ email })
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  }

  const isValid = await bcrypt.compare(password, user.password)
  if (!isValid) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  }

  const token = jwt.sign(
    { userId: user._id, email: user.email },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  )

  const res = NextResponse.json({ success: true })

  res.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })

  return res
}
