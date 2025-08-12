import { createClient, isSupabaseConfigured } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, Trophy, Users, Calendar, Settings } from "lucide-react"
import Link from "next/link"
import { signOut } from "@/lib/actions/auth-actions"

export default async function DashboardPage() {
  // If Supabase is not configured, show setup message directly
  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <h1 className="text-2xl font-bold mb-4 text-gray-900">Connect Supabase to get started</h1>
      </div>
    )
  }

  // Get the user from the server
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // If no user, redirect to login
  if (!user) {
    redirect("/auth/login")
  }

  // Get user details from users table
  const { data: userData } = await supabase.from("users").select("*").eq("id", user.id).single()

  // Get user's team if they have one
  const { data: teamData } = await supabase.from("teams").select("*").eq("user_id", user.id).single()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Trophy className="h-8 w-8 text-blue-600 mr-2" />
              <Link href="/" className="text-xl font-bold text-gray-900">
                SportsPro
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {user.email}</span>
              <form action={signOut}>
                <Button type="submit" variant="outline" size="sm">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Role: <span className="font-medium capitalize">{userData?.role || "User"}</span>
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center pb-3">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Team Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription>Manage your team and players</CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center pb-3">
              <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Tournaments</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription>View upcoming tournaments</CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center pb-3">
              <Trophy className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Leagues</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription>Browse available leagues</CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center pb-3">
              <Settings className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Settings</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <CardDescription>Account and team settings</CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Team Status */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Status</CardTitle>
            </CardHeader>
            <CardContent>
              {teamData ? (
                <div className="space-y-3">
                  <div>
                    <span className="font-medium">Team Name:</span> {teamData.name}
                  </div>
                  <div>
                    <span className="font-medium">League:</span> {teamData.league}
                  </div>
                  <div>
                    <span className="font-medium">Status:</span>{" "}
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        teamData.status === "approved"
                          ? "bg-green-100 text-green-800"
                          : teamData.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {teamData.status}
                    </span>
                  </div>
                  {teamData.status === "pending" && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4">
                      <p className="text-yellow-800 text-sm">
                        Your team registration is pending approval. You'll be notified once it's reviewed.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-gray-600 mb-4">You don't have a registered team yet.</p>
                  <Link href="/register">
                    <Button>Register Your Team</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/leagues" className="block">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Trophy className="h-4 w-4 mr-2" />
                  View Leagues
                </Button>
              </Link>
              <Link href="/tournaments" className="block">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="h-4 w-4 mr-2" />
                  View Tournaments
                </Button>
              </Link>
              {!teamData && (
                <Link href="/register" className="block">
                  <Button className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Register Team
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
