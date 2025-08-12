"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trophy, Calendar, MapPin, Users } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { createClient } from "@supabase/supabase-js"

// Initialize Supabase client
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

interface Tournament {
  id: string
  name: string
  start_date: string
  end_date: string
  status: string
  league_id: string
  leagues: {
    name: string
    max_players: number
  }
}

interface Team {
  id: string
  name: string
  status: string
  league: string
}

export default function TournamentsPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [selectedTournament, setSelectedTournament] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTournaments()
  }, [])

  useEffect(() => {
    if (selectedTournament) {
      fetchTeamsForTournament(selectedTournament)
    } else {
      setTeams([])
    }
  }, [selectedTournament])

  const fetchTournaments = async () => {
    try {
      const { data, error } = await supabase
        .from("tournaments")
        .select(`
          *,
          leagues (
            name,
            max_players
          )
        `)
        .order("start_date", { ascending: false })

      if (error) throw error
      setTournaments(data || [])
    } catch (error) {
      console.error("Error fetching tournaments:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchTeamsForTournament = async (tournamentId: string) => {
    try {
      // Get the tournament details first to find the league
      const tournament = tournaments.find((t) => t.id === tournamentId)
      if (!tournament) return

      // Fetch teams that belong to the same league as the tournament
      const { data, error } = await supabase
        .from("teams")
        .select("*")
        .eq("league", tournament.leagues.name)
        .eq("status", "approved")
        .order("name")

      if (error) throw error
      setTeams(data || [])
    } catch (error) {
      console.error("Error fetching teams:", error)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "upcoming":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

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
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600">
                Home
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-blue-600">
                About
              </Link>
              <Link href="/leagues" className="text-gray-700 hover:text-blue-600">
                Leagues
              </Link>
              <Link href="/tournaments" className="text-gray-900 hover:text-blue-600 font-medium">
                Tournaments
              </Link>
            </div>
            <div className="flex space-x-4">
              <Link href="/auth/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/register">
                <Button>Register Team</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Tournaments</h1>
          <p className="text-xl text-gray-600 mb-8">Browse all tournaments and view participating teams</p>
        </div>
      </section>

      {/* Tournament Selection */}
      <section className="px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Select a Tournament</h2>
            <Select value={selectedTournament} onValueChange={setSelectedTournament}>
              <SelectTrigger className="w-full max-w-md">
                <SelectValue placeholder="Choose a tournament to view teams" />
              </SelectTrigger>
              <SelectContent>
                {tournaments.map((tournament) => (
                  <SelectItem key={tournament.id} value={tournament.id}>
                    {tournament.name} - {tournament.leagues.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* All Tournaments */}
      <section className="px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Tournaments</h2>
          {loading ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Loading tournaments...</p>
            </div>
          ) : tournaments.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No tournaments available at the moment.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tournaments.map((tournament) => (
                <Card key={tournament.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Trophy className="h-6 w-6 text-blue-600" />
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tournament.status)}`}
                      >
                        {tournament.status}
                      </span>
                    </div>
                    <CardTitle className="text-lg">{tournament.name}</CardTitle>
                    <CardDescription className="text-blue-600 font-medium">{tournament.leagues.name}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" />
                        {formatDate(tournament.start_date)}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        {formatDate(tournament.end_date)}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        Max {tournament.leagues.max_players} players per team
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Teams for Selected Tournament */}
      {selectedTournament && (
        <section className="px-4 sm:px-6 lg:px-8 mb-12 bg-white py-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Participating Teams in {tournaments.find((t) => t.id === selectedTournament)?.name}
            </h2>
            {teams.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600">No approved teams found for this tournament.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {teams.map((team) => (
                  <Card key={team.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <Users className="h-5 w-5 text-blue-600" />
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {team.status}
                        </span>
                      </div>
                      <CardTitle className="text-base">{team.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-gray-600">{team.league}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Trophy className="h-6 w-6 mr-2" />
              <span className="text-lg font-semibold">SportsPro</span>
            </div>
            <div className="flex space-x-6">
              <Link href="/about" className="hover:text-blue-400">
                About
              </Link>
              <Link href="/leagues" className="hover:text-blue-400">
                Leagues
              </Link>
              <Link href="/tournaments" className="hover:text-blue-400">
                Tournaments
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2025 SportsPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
