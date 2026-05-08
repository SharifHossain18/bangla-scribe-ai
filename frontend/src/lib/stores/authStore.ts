import { create } from "zustand"
import { persist } from "zustand/middleware"
import client from "@/lib/api/client"

interface AuthState {
  token: string | null
  user: any | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      login: async (email, password) => {
        const res = await client.post("/api/auth/login", { email, password })
        set({ token: res.data.access_token, user: res.data.user })
      },
      logout: () => set({ token: null, user: null }),
    }),
    { name: "auth-storage" }
  )
)
