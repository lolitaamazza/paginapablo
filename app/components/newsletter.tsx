"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { subscribeToNewsletter } from "@/app/actions/newsletter"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("loading")

    const result = await subscribeToNewsletter(email, name)

    if (result.success) {
      setStatus("success")
      setMessage(result.message)
      setEmail("")
      setName("")
    } else {
      setStatus("error")
      setMessage(result.message)
    }
  }

  return (
    <section id="newsletter" className="bg-red-600 py-16">
      <div className="container mx-auto px-5">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Suscribite al Newsletter
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Recibí las últimas noticias de River Plate, entrevistas exclusivas y análisis directamente en tu correo.
          </p>
          
          {status === "success" ? (
            <div className="bg-white/20 rounded-lg p-6">
              <p className="text-white font-medium text-lg">{message}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <Input
                type="text"
                placeholder="Tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-white text-foreground placeholder:text-muted-foreground"
              />
              <Input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white text-foreground placeholder:text-muted-foreground"
              />
              <Button 
                type="submit" 
                disabled={status === "loading"}
                className="bg-white text-red-600 hover:bg-white/90 font-semibold whitespace-nowrap"
              >
                {status === "loading" ? "Enviando..." : "Suscribirse"}
              </Button>
            </form>
          )}
          
          {status === "error" && (
            <p className="text-white/90 mt-4">{message}</p>
          )}
        </div>
      </div>
    </section>
  )
}
