import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { AppSidebar } from "@/components/app-sidebar"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export const dynamic = "force-dynamic"

const statusColors: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-800",
  CONTACTED: "bg-yellow-100 text-yellow-800",
  QUALIFIED: "bg-green-100 text-green-800",
  UNQUALIFIED: "bg-gray-100 text-gray-800",
  CONVERTED: "bg-purple-100 text-purple-800",
  ARCHIVED: "bg-red-100 text-red-800",
}

export default async function LeadsPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    include: { company: true },
    take: 50,
  })

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex-1 pl-64">
        <Navbar />
        <main className="p-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Leads</h1>
              <p className="text-muted-foreground">
                Manage and qualify your pharma chemist leads
              </p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Leads</CardTitle>
              <CardDescription>
                {leads.length} chemists in your database
              </CardDescription>
            </CardHeader>
            <CardContent>
              {leads.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-muted-foreground">No leads yet.</p>
                  <p className="text-sm text-muted-foreground">
                    Import leads from PubMed, LinkedIn, or add them manually.
                  </p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Source</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.map((lead) => (
                      <TableRow key={lead.id}>
                        <TableCell className="font-medium">
                          {lead.firstName} {lead.lastName}
                        </TableCell>
                        <TableCell>{lead.title || "—"}</TableCell>
                        <TableCell>{lead.company?.name || "—"}</TableCell>
                        <TableCell>{lead.score}</TableCell>
                        <TableCell>
                          <Badge className={statusColors[lead.status] || "bg-gray-100"}>
                            {lead.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{lead.source}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
