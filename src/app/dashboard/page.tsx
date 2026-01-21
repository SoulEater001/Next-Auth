import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import LogoutButton from "./logout-button"
import { getJwtUser } from "@/lib/auth"

export default async function DashboardPage() {
  const session = await getServerSession()
  const jwtUser = getJwtUser()

  if (!session && !jwtUser) redirect("/login")

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">
        Welcome
      </h1>
       <LogoutButton />
    </div>
  )
}
