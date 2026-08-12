import { PROJECTS, type CountrySlug, type InvestmentProject } from "@/lib/luxecircle-data"
import { prisma } from "@/lib/db"
import { projectFromRow, projectToRow } from "@/lib/server/project-mapper"

async function dbAvailable() {
  try {
    await prisma.$queryRaw`SELECT 1`
    return true
  } catch {
    return false
  }
}

export async function listProjects(opts?: { country?: CountrySlug; includeUnpublished?: boolean }): Promise<InvestmentProject[]> {
  if (!(await dbAvailable())) {
    return opts?.country ? PROJECTS.filter((p) => p.country === opts.country) : [...PROJECTS]
  }

  const rows = await prisma.project.findMany({
    where: {
      ...(opts?.country ? { country: opts.country } : {}),
      ...(opts?.includeUnpublished ? {} : { published: true }),
    },
    orderBy: { updatedAt: "desc" },
  })

  if (!rows.length) return opts?.country ? PROJECTS.filter((p) => p.country === opts.country) : [...PROJECTS]
  return rows.map(projectFromRow)
}

export async function getProjectBySlug(slug: string): Promise<InvestmentProject | null> {
  if (!(await dbAvailable())) {
    return PROJECTS.find((p) => p.slug === slug) ?? null
  }
  const row = await prisma.project.findUnique({ where: { slug } })
  if (!row) return PROJECTS.find((p) => p.slug === slug) ?? null
  return projectFromRow(row)
}

export async function getProjectById(id: string): Promise<InvestmentProject | null> {
  if (!(await dbAvailable())) {
    return PROJECTS.find((p) => p.id === id) ?? null
  }
  const row = await prisma.project.findUnique({ where: { id } })
  return row ? projectFromRow(row) : null
}

export async function createProject(project: InvestmentProject) {
  const row = projectToRow(project)
  await prisma.project.create({ data: row })
  return project
}

export async function updateProject(id: string, project: InvestmentProject) {
  const row = projectToRow({ ...project, id })
  await prisma.project.update({ where: { id }, data: row })
  return project
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } })
}

export async function resetProjectsFromSeed() {
  for (const p of PROJECTS) {
    const row = projectToRow(p)
    await prisma.project.upsert({ where: { id: p.id }, create: row, update: row })
  }
  const keep = new Set(PROJECTS.map((p) => p.id))
  const all = await prisma.project.findMany({ select: { id: true } })
  for (const row of all) {
    if (!keep.has(row.id)) await prisma.project.delete({ where: { id: row.id } })
  }
  return listProjects({ includeUnpublished: true })
}
