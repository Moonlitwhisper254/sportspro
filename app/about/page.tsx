import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Users, Shield, Award } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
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
              <Link href="/about" className="text-gray-900 hover:text-blue-600 font-medium">
                About
              </Link>
              <Link href="/leagues" className="text-gray-700 hover:text-blue-600">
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

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About SportsPro</h1>
          <p className="text-xl text-gray-600 mb-8">
            We're dedicated to revolutionizing sports management through innovative technology and streamlined processes
            that bring teams, players, and organizers together.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                SportsPro was founded with a simple mission: to make sports management accessible, efficient, and
                enjoyable for everyone involved. From grassroots community leagues to professional organizations, we
                provide the tools needed to focus on what matters most - the game.
              </p>
              <p className="text-lg text-gray-600">
                Our platform eliminates the administrative burden that often comes with managing sports teams and
                tournaments, allowing organizers to spend more time developing talent and building communities.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Why Choose SportsPro?</h3>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Shield className="h-5 w-5 mr-3" />
                  Secure and reliable platform
                </li>
                <li className="flex items-center">
                  <Users className="h-5 w-5 mr-3" />
                  Easy team and player management
                </li>
                <li className="flex items-center">
                  <Award className="h-5 w-5 mr-3" />
                  Professional tournament organization
                </li>
                <li className="flex items-center">
                  <Trophy className="h-5 w-5 mr-3" />
                  Comprehensive reporting and analytics
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What We Offer</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-blue-600 mb-4" />
                <CardTitle>Team Registration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Streamlined team registration process with approval workflows and comprehensive team management tools.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-10 w-10 text-blue-600 mb-4" />
                <CardTitle>Player Management</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Complete player profiles with document uploads, eligibility tracking, and roster management
                  capabilities.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Trophy className="h-10 w-10 text-blue-600 mb-4" />
                <CardTitle>Tournament Organization</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Create and manage tournaments with automated scheduling, bracket generation, and real-time updates.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of teams and organizers who trust SportsPro for their sports management needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                Register Your Team
              </Button>
            </Link>
            <Link href="/leagues">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-3 text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                Explore Leagues
              </Button>
            </Link>
          </div>
        </div>
      </section>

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
