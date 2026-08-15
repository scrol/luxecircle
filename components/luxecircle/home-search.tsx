import { SearchForm } from "@/components/luxecircle/search-form"
import { listingLocations, listingTypes } from "@/lib/listings"
import { listProjects } from "@/lib/server/projects"

export async function HomeSearch() {
  const projects = await listProjects()
  return <SearchForm locations={listingLocations(projects)} types={listingTypes(projects)} />
}
