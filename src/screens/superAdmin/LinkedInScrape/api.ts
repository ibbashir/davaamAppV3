import { postRequest } from "@/Apis/Api"

/** LinkedIn Scrape — People Finder search. Superadmin only. */

export interface PeopleSearchParams {
  title: string
  company: string
  location: string
  keywords: string
  country: string
  pages: number
}

export interface Person {
  name: string
  title: string
  company: string
  location: string
  url: string
  snippet: string
  raw: Record<string, unknown>
}

export const DEFAULT_PARAMS: PeopleSearchParams = {
  title: "HR",
  company: "",
  location: "Karachi",
  keywords: "FMCG",
  country: "PK",
  pages: 1,
}

const str = (v: unknown): string => (typeof v === "string" ? v : v == null ? "" : String(v))
const pick = (o: Record<string, unknown>, keys: string[]): string => {
  for (const k of keys) if (o[k] != null && o[k] !== "") return str(o[k])
  return ""
}

/** The backend response shape isn't fixed, so find the results array wherever it is. */
function findArray(data: unknown): unknown[] {
  if (Array.isArray(data)) return data
  if (data && typeof data === "object") {
    const o = data as Record<string, unknown>
    for (const k of ["results", "people", "profiles", "items", "data"]) {
      const found = findArray(o[k])
      if (found.length) return found
    }
  }
  return []
}

export function normalizePeople(data: unknown): Person[] {
  return findArray(data).map((item) => {
    const o = (item && typeof item === "object" ? item : { name: str(item) }) as Record<string, unknown>
    return {
      name: pick(o, ["name", "fullName", "full_name", "displayName"]) ||
        [pick(o, ["firstName", "first_name"]), pick(o, ["lastName", "last_name"])].filter(Boolean).join(" "),
      title: pick(o, ["title", "headline", "jobTitle", "position"]),
      company: pick(o, ["company", "companyName", "organization"]),
      location: pick(o, ["location", "city", "region"]),
      url: pick(o, ["url", "link", "profileUrl", "profile_url", "linkedin", "linkedinUrl"]),
      snippet: pick(o, ["snippet", "description", "summary"]),
      raw: o,
    }
  })
}

export async function searchPeople(params: PeopleSearchParams): Promise<Person[]> {
  const res = await postRequest<unknown>("/superadmin/people-finder/search", params)
  return normalizePeople(res)
}
