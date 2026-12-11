import * as React from "react"
import { SiteHeader } from "@/components/superAdmin/site-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { IconBrandLinkedin, IconDownload, IconExternalLink, IconSearch } from "@tabler/icons-react"
import { toast } from "sonner"
import { errorMessage } from "@/components/hr/hr-api"
import {
  DEFAULT_PARAMS, searchPeople, type PeopleSearchParams, type Person,
} from "./api"

function downloadCsv(rows: Person[]) {
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`
  const head = ["Name", "Title", "Company", "Location", "Profile URL"]
  const lines = rows.map((p) => [p.name, p.title, p.company, p.location, p.url].map(esc).join(","))
  const blob = new Blob([[head.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" })
  const a = document.createElement("a")
  a.href = URL.createObjectURL(blob)
  a.download = "linkedin-scrape.csv"
  a.click()
  URL.revokeObjectURL(a.href)
}

/** LinkedIn Scrape — find people by title/company/location via People Finder. Superadmin only. */
export default function LinkedInScrape() {
  const [params, setParams] = React.useState<PeopleSearchParams>(DEFAULT_PARAMS)
  const [results, setResults] = React.useState<Person[]>([])
  const [loading, setLoading] = React.useState(false)
  const [searched, setSearched] = React.useState(false)

  const set = <K extends keyof PeopleSearchParams>(k: K, v: PeopleSearchParams[K]) =>
    setParams((p) => ({ ...p, [k]: v }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const people = await searchPeople({ ...params, pages: Math.max(1, params.pages || 1) })
      setResults(people)
      setSearched(true)
      if (!people.length) toast.info("No results found")
    } catch (err) {
      toast.error(errorMessage(err, "Search failed"))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SiteHeader title="LinkedIn Scrape" />
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 py-4 sm:px-4 md:py-6 lg:px-6">
        <div>
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <IconBrandLinkedin className="h-5 w-5 text-sky-600" /> LinkedIn Scrape
          </h1>
          <p className="text-sm text-muted-foreground">
            Find people on LinkedIn by job title, company, location and keywords.
          </p>
        </div>

        <form onSubmit={submit} className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2 lg:grid-cols-6">
          <div className="space-y-1.5">
            <Label htmlFor="ls-title">Title</Label>
            <Input id="ls-title" value={params.title} onChange={(e) => set("title", e.target.value)} placeholder="HR" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ls-company">Company</Label>
            <Input id="ls-company" value={params.company} onChange={(e) => set("company", e.target.value)} placeholder="Optional" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ls-location">Location</Label>
            <Input id="ls-location" value={params.location} onChange={(e) => set("location", e.target.value)} placeholder="Karachi" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ls-keywords">Keywords</Label>
            <Input id="ls-keywords" value={params.keywords} onChange={(e) => set("keywords", e.target.value)} placeholder="FMCG" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ls-country">Country</Label>
            <Input id="ls-country" value={params.country} onChange={(e) => set("country", e.target.value.toUpperCase())} maxLength={2} placeholder="PK" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ls-pages">Pages</Label>
            <Input id="ls-pages" type="number" min={1} max={10} value={params.pages}
              onChange={(e) => set("pages", Number(e.target.value))} />
          </div>
          <div className="flex gap-2 sm:col-span-2 lg:col-span-6">
            <Button type="submit" disabled={loading}>
              <IconSearch className="mr-1 h-4 w-4" /> {loading ? "Searching…" : "Search"}
            </Button>
            <Button type="button" variant="outline" disabled={!results.length}
              onClick={() => downloadCsv(results)}>
              <IconDownload className="mr-1 h-4 w-4" /> Export CSV
            </Button>
          </div>
        </form>

        {searched && (
          <div className="rounded-lg border">
            <div className="border-b px-4 py-2 text-sm text-muted-foreground">
              {results.length} result{results.length === 1 ? "" : "s"}
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      No people found.
                    </TableCell>
                  </TableRow>
                ) : (
                  results.map((p, i) => (
                    <TableRow key={p.url || i}>
                      <TableCell className="font-medium">{p.name || "—"}</TableCell>
                      <TableCell className="max-w-xs whitespace-normal">{p.title || "—"}</TableCell>
                      <TableCell>{p.company || "—"}</TableCell>
                      <TableCell>{p.location || "—"}</TableCell>
                      <TableCell>
                        {p.url && (
                          <Button variant="ghost" size="icon" asChild>
                            <a href={p.url} target="_blank" rel="noreferrer" aria-label="Open profile">
                              <IconExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </>
  )
}
