import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import { CHAPORA_RIVER, PROJECTS, type InvestmentProject } from "@/lib/luxecircle-data"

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
  hasHydrated: boolean
  setHasHydrated: (v: boolean) => void
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  addProject: (project: InvestmentProject) => void
  updateProject: (id: string, updates: Partial<InvestmentProject>) => void
  deleteProject: (id: string) => void
  getProjectById: (id: string) => InvestmentProject | undefined
  resetProjects: () => void
}

const ADMIN_EMAIL = "admin@luxecircle.com"
const ADMIN_PASSWORD = "admin123"

function mergeSeedProjects(persisted: InvestmentProject[] | undefined): InvestmentProject[] {
  const seed = PROJECTS
  if (!persisted?.length) return seed.map((p) => structuredClone(p))

  const byId = new Map(persisted.map((p) => [p.id, p]))
  // Ensure seed projects exist; prefer persisted versions when present
  const merged = seed.map((seedProject) => {
    const existing = byId.get(seedProject.id)
    if (!existing) return structuredClone(seedProject)
    byId.delete(seedProject.id)
    // If persisted project is missing new fields (legacy), merge with seed
    return {
      ...seedProject,
      ...existing,
      products: existing.products?.length ? existing.products : seedProject.products,
      amenities: existing.amenities?.length ? existing.amenities : seedProject.amenities,
      keyHighlights: existing.keyHighlights?.length ? existing.keyHighlights : seedProject.keyHighlights,
      aiAnalysis: existing.aiAnalysis ?? seedProject.aiAnalysis,
    }
  })
  // Keep any custom projects admin added
  for (const custom of Array.from(byId.values())) merged.push(custom)
  return merged
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      user: null,
      projects: PROJECTS.map((p) => structuredClone(p)),
      isAuthenticated: false,
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),
      login: async (email, password) => {
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          set({ user: { id: "1", name: "Admin", email: ADMIN_EMAIL, role: "admin" }, isAuthenticated: true })
        } else {
          throw new Error("Invalid credentials")
        }
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      addProject: (project) =>
        set((state) => ({
          projects: [...state.projects, project],
        })),
      updateProject: (id, updates) =>
        set((state) => ({
          projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),
      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
        })),
      getProjectById: (id) => get().projects.find((p) => p.id === id),
      resetProjects: () => set({ projects: PROJECTS.map((p) => structuredClone(p)) }),
    }),
    {
      name: "luxecircle-storage",
      version: 4,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        user: s.user,
        projects: s.projects,
        isAuthenticated: s.isAuthenticated,
      }),
      migrate: (persistedState) => {
        const state = persistedState as Partial<Store>
        return {
          ...state,
          projects: mergeSeedProjects(state.projects),
        }
      },
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    },
  ),
)

if (typeof window !== "undefined") {
  useStore.persist.onFinishHydration(() => {
    useStore.getState().setHasHydrated(true)
  })
}

export function useProjects(): InvestmentProject[] {
  const projects = useStore((s) => s.projects)
  const hasHydrated = useStore((s) => s.hasHydrated)
  if (!hasHydrated) return PROJECTS
  return projects
}

export function useProjectBySlug(slug: string): InvestmentProject | undefined {
  const projects = useProjects()
  return projects.find((p) => p.slug === slug) ?? PROJECTS.find((p) => p.slug === slug)
}

export { CHAPORA_RIVER }
