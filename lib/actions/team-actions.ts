"use server"

import { createClient } from "@supabase/supabase-js"

// Initialize Supabase client with service role key for server actions
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

export async function registerTeam(prevState: any, formData: FormData) {
  try {
    // Extract form data
    const teamName = formData.get("teamName")?.toString()
    const league = formData.get("league")?.toString()
    const contactPerson = formData.get("contactPerson")?.toString()
    const email = formData.get("email")?.toString()
    const phone = formData.get("phone")?.toString()
    const address = formData.get("address")?.toString()
    const additionalInfo = formData.get("additionalInfo")?.toString()

    // Validate required fields
    if (!teamName || !league || !contactPerson || !email || !phone || !address) {
      return { error: "All required fields must be filled out." }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return { error: "Please enter a valid email address." }
    }

    // Check if team name already exists
    const { data: existingTeam, error: checkError } = await supabase
      .from("teams")
      .select("id")
      .eq("name", teamName)
      .single()

    if (checkError && checkError.code !== "PGRST116") {
      // PGRST116 is "not found" which is what we want
      console.error("Error checking existing team:", checkError)
      return { error: "An error occurred while processing your registration. Please try again." }
    }

    if (existingTeam) {
      return { error: "A team with this name already exists. Please choose a different name." }
    }

    // Check if email already exists
    const { data: existingEmail, error: emailCheckError } = await supabase
      .from("teams")
      .select("id")
      .eq("email", email)
      .single()

    if (emailCheckError && emailCheckError.code !== "PGRST116") {
      console.error("Error checking existing email:", emailCheckError)
      return { error: "An error occurred while processing your registration. Please try again." }
    }

    if (existingEmail) {
      return { error: "A team with this email address already exists." }
    }

    // Insert new team with pending status
    const { data, error } = await supabase
      .from("teams")
      .insert({
        name: teamName,
        league: league,
        contact_person: contactPerson,
        email: email,
        phone: phone,
        address: address,
        status: "pending", // Teams start as pending approval
        // Note: user_id will be set later when authentication is implemented
      })
      .select()
      .single()

    if (error) {
      console.error("Error inserting team:", error)
      return { error: "Failed to register team. Please try again." }
    }

    // Return success
    return { success: true, teamId: data.id }
  } catch (error) {
    console.error("Unexpected error in registerTeam:", error)
    return { error: "An unexpected error occurred. Please try again." }
  }
}
