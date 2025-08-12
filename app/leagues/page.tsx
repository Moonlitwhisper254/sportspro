"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trophy, Users, Calendar, MapPin } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { createClient } from "@supabase/supabase-js"

// Initialize Supabase client
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

interface League {
  id: string
  name: string
  description: string
  max_players: number
  created_at: string
}

interface Tournament {
  id: string
  name: string
  start_date: string
  end_date: string
  status: string
  league_id: string
}

export default function LeaguesPage() {
  const [leagues, setLeagues] = useState<League[]>([])
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [selectedLeague, setSelectedLeague] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeagues()
  }, [])

  useEffect(() => {
    if (selectedLeague) {
      fetchTournaments(selectedLeague)
    } else {
      setTournaments([])
    }
  }, [selectedLeague])

  const fetchLeagues = async () => {
    try {
      const { data, error } = await supabase.from("leagues").select("*").order("name")

      if (error) throw error
      setLeagues(data || [])
    } catch (error) {
      console.error("Error fetching leagues:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchTournaments = async (leagueId: string) => {
    try {
      const { data, error } = await supabase
        .from("tournaments")
        .select("*")
        .eq("league_id", leagueId)
        .order("start_date", { ascending: false })

      if (error) throw error
      setTournaments(data || [])
    } catch (error) {
      console.error("Error fetching tournaments:", error)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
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
              <Link href="/leagues" className="text-gray-900 hover:text-blue-600 font-medium">
                Leagues
              </Link>
              <Link href="/tournaments" className="text-gray-700 hover:text-blue-600">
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Leagues</h1>
          <p className="text-xl text-gray-600 mb-8">Explore our different leagues and their associated tournaments</p>
        </div>
      </section>

      {/* League Selection */}
      <section className="px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Select a League</h2>
            <Select value={selectedLeague} onValueChange={setSelectedLeague}>
              <SelectTrigger className="w-full max-w-md">
                <SelectValue placeholder="Choose a league to view tournaments" />
              </SelectTrigger>
              <SelectContent>
                {leagues.map((league) => (
                  <SelectItem key={league.id} value={league.id}>
                    {league.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Leagues Overview */}
      <section className="px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Leagues</h2>
          {loading ? (
            <div className="text-center py-8">
              <p className="text-gray-600">Loading leagues...</p>
            </div>
          ) : leagues.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No leagues available at the moment.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leagues.map((league) => (
                <Card key={league.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Trophy className="h-8 w-8 text-blue-600" />
                      <span className="text-sm text-gray-500">Max {league.max_players} players</span>
                    </div>
                    <CardTitle className="text-xl">{league.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base mb-4">{league.description}</CardDescription>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-1" />
                      Maximum {league.max_players} players per team
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Tournaments for Selected League */}
      {selectedLeague && (
        <section className="px-4 sm:px-6 lg:px-8 mb-12 bg-white py-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Tournaments in {leagues.find((l) => l.id === selectedLeague)?.name}
            </h2>
            {tournaments.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600">No tournaments found for this league.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tournaments.map((tournament) => (
                  <Card key={tournament.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Calendar className="h-6 w-6 text-blue-600" />
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            tournament.status === "active"
                              ? "bg-green-100 text-green-800"
                              : tournament.status === "upcoming"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {tournament.status}
                        </span>
                      </div>
                      <CardTitle className="text-lg">{tournament.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          Start: {formatDate(tournament.start_date)}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          End: {formatDate(tournament.end_date)}
                        </div>
                      </div>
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
