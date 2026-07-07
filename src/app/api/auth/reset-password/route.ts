import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import fs from "fs"
import path from "path"

const getUsersFile = () => {
  const filePath = path.join(process.cwd(), "users.json")
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]))
  }
  return {
    filePath,
    users: JSON.parse(fs.readFileSync(filePath, "utf8"))
  }
}

export async function POST(req: Request) {
  try {
    const { token, email, password } = await req.json()

    if (!token || !email || !password) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    const { filePath, users } = getUsersFile()
    const userIndex = users.findIndex((u: any) => u.email === email)

    if (userIndex === -1) {
      return NextResponse.json({ message: "Invalid request" }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    users[userIndex].password = hashedPassword

    fs.writeFileSync(filePath, JSON.stringify(users, null, 2))

    return NextResponse.json({ message: "Password reset successfully" }, { status: 200 })
  } catch (error) {
    console.error("Password reset error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
