import { AdminLayoutShell } from "@/components/admin-layout-shell"
import { BRAND } from "@/lib/luxecircle-data"

export const metadata = { title: `Admin | ${BRAND.name}` }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminLayoutShell>{children}</AdminLayoutShell>
}
