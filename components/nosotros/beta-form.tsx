"use client"

import type React from "react"

// COMPONENTE CON ESTADO LOCAL: Maneja el formulario
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface BetaFormProps {
  onSubmit?: (email: string) => void
}

export function BetaForm({ onSubmit }: BetaFormProps) {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (onSubmit) {
      onSubmit(email)
    }
    console.log("[v0] Email registrado:", email)
  }

  return (
    <div className="bg-gray-50 rounded-3xl p-10 border border-gray-200">
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-semibold text-gray-800">Acceso Beta Gratuito</h2>
          <p className="text-gray-600">Sé uno de los primeros en probar FinanSmart</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Ingresa tu correo electrónico</label>
            <Input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-white border-gray-300"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#0A0A0A] text-[#E89B2C] hover:bg-[#1A1A1A] py-6 text-lg rounded-lg"
          >
            Descarga ahora
          </Button>
        </form>

        <p className="text-sm text-gray-600 text-center">
          Al registrarte, aceptas recibir actualizaciones sobre FinanSmart
        </p>
      </div>
    </div>
  )
}
