import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { authConfig } from "./auth.config"
import bcrypt from "bcryptjs"
import fs from "fs"
import path from "path"

// Simple file-based mock DB for users to avoid Postgres requirement
const getUsersFile = () => {
  const filePath = path.join(process.cwd(), "users.json")
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]))
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"))
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET || "zk_mehendi_mock_secret_key_for_local_dev_and_jwt_signing",
  trustHost: true,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null
        
        try {
          const users = getUsersFile()
          const user = users.find((u: any) => u.email === credentials.email)
          
          if (!user || !user.password) return null

          const passwordsMatch = await bcrypt.compare(
            credentials.password as string,
            user.password
          )

          if (passwordsMatch) return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          }
        } catch (error) {
          console.error("Auth error:", error)
        }
        return null
      }
    })
  ],
})
