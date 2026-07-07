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
    const { firstName, lastName, email, password } = await req.json()

    if (!email || !password || !firstName) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      )
    }

    const name = `${firstName} ${lastName || ''}`.trim()

    const { filePath, users } = getUsersFile()

    const existingUser = users.find((u: any) => u.email === email)
    if (existingUser) {
      return NextResponse.json(
        { message: "User with this email already exists" },
        { status: 400 }
      )
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    
    const newUser = {
      id: Math.random().toString(36).substring(7),
      name,
      email,
      password: hashedPassword,
      role: "USER",
      createdAt: new Date().toISOString()
    }
    
    users.push(newUser)
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2))

    return NextResponse.json(
      { message: "User registered successfully", user: { name: newUser.name, email: newUser.email } },
      { status: 201 }
    )
  } catch (error) {
    console.error("Registration Error:", error)
    return NextResponse.json(
      { message: "An error occurred during registration" },
      { status: 500 }
    )
  }
}
