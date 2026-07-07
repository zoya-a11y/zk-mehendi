import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import bcrypt from "bcryptjs"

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
    const { email, newPassword } = await req.json()

    if (!email || !newPassword) {
      return NextResponse.json(
        { message: "Email and new password are required" },
        { status: 400 }
      )
    }

    const { filePath, users } = getUsersFile()
    const userIndex = users.findIndex((u: any) => u.email === email)

    if (userIndex === -1) {
      return NextResponse.json(
        { message: "No account found with this email address" },
        { status: 404 }
      )
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10)

    // Update the user's password
    users[userIndex].password = hashedPassword

    // Save back to file
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2))

    return NextResponse.json(
      { message: "Password updated successfully! You can now log in." },
      { status: 200 }
    )
  } catch (error) {
    console.error("Reset password error:", error)
    return NextResponse.json(
      { message: "An error occurred while updating the password" },
      { status: 500 }
    )
  }
}
