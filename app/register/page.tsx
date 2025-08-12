import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import TeamRegistrationForm from "@/components/team-registration-form"

export default function RegisterPage() {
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
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Register Your Team</h1>
          <p className="text-xl text-gray-600 mb-8">
            Join our sports community by registering your team. Once submitted, your registration will be reviewed and
            approved by our administrators.
          </p>
        </div>
      </section>

      {/* Registration Form */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Team Registration Form</CardTitle>
              <CardDescription>
                Please fill out all required information. Your team will be reviewed for approval within 2-3 business
                days.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TeamRegistrationForm />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Information Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 bg-white">
        <div className="max-w-4xl mx-auto py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">What Happens Next?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-lg">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Submit Registration</h3>
              <p className="text-gray-600">
                Complete and submit your team registration form with all required details.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-lg">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Review Process</h3>
              <p className="text-gray-600">Our administrators will review your application within 2-3 business days.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold text-lg">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Get Approved</h3>
              <p className="text-gray-600">Once approved, you can log in and start managing your team and players.</p>
            </div>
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
