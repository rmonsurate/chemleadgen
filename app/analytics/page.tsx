import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { AppSidebar } from "@/components/app-sidebar"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export default async function AnalyticsPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex-1 pl-64">
        <Navbar />
        <main className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Analytics</h1>
            <p className="text-muted-foreground">
              Track campaign performance and lead conversion metrics
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Emails Sent</CardTitle>
                <CardDescription>Total outreach emails</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">0</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Open Rate</CardTitle>
                <CardDescription>Email open percentage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">0%</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Reply Rate</CardTitle>
                <CardDescription>Lead response rate</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">0%</div>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Campaign Performance</CardTitle>
              <CardDescription>Detailed metrics will appear once campaigns are sent</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="py-12 text-center">
                <p className="text-muted-foreground">No campaign data yet.</p>
                <p className="text-sm text-muted-foreground">
                  Create and send campaigns to see performance analytics.
                </p>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
