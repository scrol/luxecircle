import { Prisma } from "@prisma/client"
import { PROJECTS, type CountrySlug, type InvestmentProject, type ProjectProduct } from "@/lib/luxecircle-data"
import { prisma } from "@/lib/db"
import { projectFromRow, projectToRow } from "@/lib/server/project-mapper"
import { normalizeProject } from "@/lib/project-defaults"

function isUniqueClash(err: unknown) {
  return err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002"
}

let dbOkCache: { value: boolean; at: number } | null = null

async function dbAvailable() {
  const now = Date.now()
  if (dbOkCache && now - dbOkCache.at < 15_000) return dbOkCache.value
  try {
    await prisma.$queryRaw`SELECT 1`
    dbOkCache = { value: true, at: now }
    return true
  } catch {
    dbOkCache = { value: false, at: now }
    return false
  }
}

function seedProjects(country?: CountrySlug) {
  const all = PROJECTS.map((p) => normalizeProject(structuredClone(p)))
  return country ? all.filter((p) => p.country === country) : all
}

export async function listProjects(opts?: { country?: CountrySlug; includeUnpublished?: boolean }): Promise<InvestmentProject[]> {
  if (!(await dbAvailable())) return seedProjects(opts?.country)

  const rows = await prisma.project.findMany({
    where: {
      ...(opts?.country ? { country: opts.country } : {}),
      ...(opts?.includeUnpublished ? {} : { published: true }),
    },
    orderBy: { updatedAt: "desc" },
  })

  return rows.map(projectFromRow)
}

export async function getProjectBySlug(slug: string, opts?: { includeUnpublished?: boolean }): Promise<InvestmentProject | null> {
  if (!(await dbAvailable())) {
    return seedProjects().find((p) => p.slug === slug) ?? null
  }
  const row = await prisma.project.findUnique({ where: { slug } })
  if (!row) return null
  if (!opts?.includeUnpublished && !row.published) return null
  return projectFromRow(row)
}

export async function getProjectById(id: string): Promise<InvestmentProject | null> {
  if (!(await dbAvailable())) {
    return seedProjects().find((p) => p.id === id) ?? null
  }
  const row = await prisma.project.findUnique({ where: { id } })
  return row ? projectFromRow(row) : null
}

export async function getProductByPath(slug: string, productSlug: string) {
  const project = await getProjectBySlug(slug)
  if (!project) return null
  const product = project.products.find((p) => p.slug === productSlug) ?? null
  if (!product) return null
  return { project, product }
}

export async function listProductParams() {
  const projects = await listProjects()
  return projects.flatMap((p) =>
    (p.products || []).map((prod: ProjectProduct) => ({ slug: p.slug, product: prod.slug })),
  )
}

export async function createProject(project: InvestmentProject) {
  const existing = await prisma.project.findUnique({ where: { slug: project.slug } })
  if (existing) throw new Error("SLUG_TAKEN")
  const row = projectToRow(project)
  try {
    await prisma.project.create({ data: row })
  } catch (err) {
    if (isUniqueClash(err)) throw new Error("SLUG_TAKEN")
    throw err
  }
  return normalizeProject(project)
}

export async function updateProject(id: string, project: InvestmentProject) {
  const clash = await prisma.project.findFirst({
    where: { slug: project.slug, NOT: { id } },
    select: { id: true },
  })
  if (clash) throw new Error("SLUG_TAKEN")
  const row = projectToRow({ ...project, id })
  try {
    await prisma.project.update({ where: { id }, data: row })
  } catch (err) {
    if (isUniqueClash(err)) throw new Error("SLUG_TAKEN")
    throw err
  }
  return normalizeProject({ ...project, id })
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
