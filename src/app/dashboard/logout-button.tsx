"use client"

import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function LogoutButton() {

  const handleLogout = async () => {
    toast.success("You have been logged out successfully");

    await signOut({ callbackUrl: "/login" })
  }

  return (
    <Button className='' onClick={handleLogout}>Logout</Button>
  )
}
