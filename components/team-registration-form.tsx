"use client"

import { useState, useEffect } from "react"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, CheckCircle } from "lucide-react"
import { createClient } from "@supabase/supabase-js"
import { registerTeam } from "@/lib/actions/team-actions"

// Initialize Supabase client
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

interface League {
  id: string
  name: string
  description: string
  max_players: number
}

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Registering Team...
        </>
      ) : (
        "Register Team"
      )}
    </Button>
  )
}

export default function TeamRegistrationForm() {
  const [leagues, setLeagues] = useState<League[]>([])
  const [selectedLeague, setSelectedLeague] = useState("")
  const [state, formAction] = useActionState(registerTeam, null)

  useEffect(() => {
    fetchLeagues()
  }, [])

  const fetchLeagues = async () => {
    try {
      const { data, error } = await supabase.from("leagues").select("*").order("name")

      if (error) throw error
      setLeagues(data || [])
    } catch (error) {
      console.error("Error fetching leagues:", error)
    }
  }

  // Show success message if registration was successful
  if (state?.success) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Registration Submitted!</h3>
        <p className="text-gray-600 mb-6">
          Thank you for registering your team. We'll review your application and get back to you within 2-3 business
          days.
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800 font-medium">What's Next?</p>
          <p className="text-blue-700 text-sm mt-1">
            You'll receive an email confirmation once your team is approved. Then you can log in to manage your team and
            add players.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-6">
      {state?.error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">{state.error}</div>
      )}

      {/* Team Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Team Information</h3>

        <div className="space-y-2">
          <Label htmlFor="teamName">Team Name *</Label>
          <Input
            id="teamName"
            name="teamName"
            type="text"
            placeholder="Enter your team name"
            required
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="league">League *</Label>
          <Select name="league" value={selectedLeague} onValueChange={setSelectedLeague} required>
            <SelectTrigger>
              <SelectValue placeholder="Select a league" />
            </SelectTrigger>
            <SelectContent>
              {leagues.map((league) => (
                <SelectItem key={league.id} value={league.name}>
                  {league.name} (Max {league.max_players} players)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>

        <div className="space-y-2">
          <Label htmlFor="contactPerson">Contact Person *</Label>
          <Input
            id="contactPerson"
            name="contactPerson"
            type="text"
            placeholder="Full name of team contact"
            required
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input id="email" name="email" type="email" placeholder="team@example.com" required className="w-full" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" required className="w-full" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Address *</Label>
          <Textarea
            id="address"
            name="address"
            placeholder="Team's primary address"
            required
            className="w-full"
            rows={3}
          />
        </div>
      </div>

      {/* Additional Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Additional Information</h3>

        <div className="space-y-2">
          <Label htmlFor="additionalInfo">Additional Comments (Optional)</Label>
          <Textarea
            id="additionalInfo"
            name="additionalInfo"
            placeholder="Any additional information about your team..."
            className="w-full"
            rows={3}
          />
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="font-semibold text-gray-900 mb-2">Registration Terms</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• All team information must be accurate and up-to-date</li>
          <li>• Teams must comply with league rules and regulations</li>
          <li>• Registration is subject to approval by league administrators</li>
          <li>• Teams may be required to provide additional documentation</li>
        </ul>
      </div>

      <SubmitButton />
    </form>
  )
}
