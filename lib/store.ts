import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import { CHAPORA_RIVER, type InvestmentProject } from "@/lib/luxecircle-data"

export type User = {
  id: string
  name: string
  email: string
  role: "admin"
}

type Store = {
  user: User | null
  projects: InvestmentProject[]
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  updateProject: (id: string, updates: Partial<InvestmentProject>) => void
}

const ADMIN_EMAIL = "admin@luxecircle.com"
const ADMIN_PASSWORD = "admin123"

export const useStore = create<Store>()(
  persist(
    (set) => ({
      user: null,
      projects: [CHAPORA_RIVER],
      isAuthenticated: false,
      login: async (email, password) => {
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          set({ user: { id: "1", name: "Admin", email: ADMIN_EMAIL, role: "admin" }, isAuthenticated: true })
        } else {
          throw new Error("Invalid credentials")
        }
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      updateProject: (id, updates) =>
        set((state) => ({
          projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),
    }),
    {
      name: "luxecircle-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ user: s.user, projects: s.projects, isAuthenticated: s.isAuthenticated }),
    },
  ),
)
