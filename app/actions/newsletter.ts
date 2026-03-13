"use server"

import { createClient } from "@/lib/supabase/server"

export async function subscribeToNewsletter(email: string, name?: string) {
  if (!email) {
    return { success: false, message: "El email es requerido" }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, message: "Por favor ingresá un email válido" }
  }

  try {
    const supabase = await createClient()

    // Check if email already exists
    const { data: existing } = await supabase
      .from("subscribers")
      .select("email")
      .eq("email", email.toLowerCase())
      .single()

    if (existing) {
      return { success: false, message: "Este email ya está suscripto" }
    }

    // Insert new subscriber
    const { error } = await supabase
      .from("subscribers")
      .insert({
        email: email.toLowerCase(),
        name: name || null,
      })

    if (error) {
      console.error("Error subscribing:", error)
      return { success: false, message: "Hubo un error. Por favor intentá de nuevo." }
    }

    return { success: true, message: "¡Gracias por suscribirte! Pronto recibirás nuestras novedades." }
  } catch (error) {
    console.error("Error subscribing:", error)
    return { success: false, message: "Hubo un error. Por favor intentá de nuevo." }
  }
}
