"use client"

import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleEmailLogin = async () => {
    if (!email || !password) {
      toast.warning("Email and password are required");
      return
    }
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    })

    if (res.ok) {
      toast.success("Login Successful");

      setTimeout(() => {
        window.location.href = "/dashboard"
      }, 800)
    } else {
      toast.error("Email or password is incorrect")
    }
  }
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-[350px]">
        <CardHeader className={''}>
          <CardTitle className={''}>Sign in</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <Input className={''}
            type={'email'}
            placeholder="Email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          />

          <Input className={''}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          />

          <Button className="w-full" onClick={handleEmailLogin}>
            Sign in with Email
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              toast("Redirecting to Google…")
              signIn("google", { callbackUrl: "/dashboard" })
            }}
          >
            Sign in with Google
          </Button>
          <Button
            variant="link"
            className="w-full"
            onClick={() => (window.location.href = "/register")}
          >
            New user? Register
          </Button>

        </CardContent>
      </Card>
    </div>
  )
}
