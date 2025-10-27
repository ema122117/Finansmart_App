"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function NosotrosPage() {
  const [email, setEmail] = useState("")

  // Función que se ejecuta cuando se envía el formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`¡Gracias por registrarte! Te enviaremos información a ${email}`)
    setEmail("")
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-[#0A0A0A] py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-serif text-6xl lg:text-7xl text-white leading-tight text-balance font-bold">
            Comienza <span className="text-[#E89B2C]">Hoy tu</span>
          </h1>
          <p className="text-white text-lg mt-6 max-w-3xl mx-auto leading-relaxed">
            Únete a los primeros usuarios y toma el control de tus finanzas personales
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Content - Beta Form */}
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Acceso Beta Gratuito</h2>
              <p className="text-gray-600 mb-6">Sé uno de los primeros en probar FinanSmart</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Ingresa tu correo electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#E89B2C] focus:border-transparent"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#E89B2C] hover:bg-[#d88a1b] text-black font-semibold py-6 text-lg"
                >
                  Descarga ahora
                </Button>

                <p className="text-sm text-gray-500 text-center">
                  Al registrarte, aceptas recibir actualizaciones sobre FinanSmart
                </p>
              </form>
            </div>

            {/* Right Content - App Store Links */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">También disponible en tiendas de apps</h3>
                <p className="text-gray-600 mb-8">Descarga directamente desde tu tienda favorita</p>

                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  <button className="flex items-center gap-3 bg-white border-2 border-gray-300 rounded-2xl px-6 py-4 hover:border-gray-400 transition-colors">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5Z"
                        fill="#00D9FF"
                      />
                      <path d="M16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12Z" fill="#FFCE00" />
                      <path
                        d="M3.84 2.15C4.25 1.93 4.73 1.94 5.13 2.18L16.81 8.88L14.54 11.15L3.84 2.15Z"
                        fill="#00F076"
                      />
                      <path
                        d="M16.81 8.88L19.78 10.58C20.54 11.03 20.54 12.12 19.78 12.58L16.81 14.27L14.54 12L16.81 8.88Z"
                        fill="#FF3A44"
                      />
                    </svg>
                    <div className="text-left">
                      <p className="text-xs text-gray-600">Disponible en</p>
                      <p className="text-lg font-semibold text-gray-800">Play Store</p>
                    </div>
                  </button>

                  <button className="flex items-center gap-3 bg-white border-2 border-gray-300 rounded-2xl px-6 py-4 hover:border-gray-400 transition-colors">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                    </svg>
                    <div className="text-left">
                      <p className="text-xs text-gray-600">Disponible en</p>
                      <p className="text-lg font-semibold text-gray-800">App Store</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* QR Code Section */}
              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 text-center">
                <div className="w-40 h-40 mx-auto mb-4 bg-gray-300 rounded-2xl flex items-center justify-center">
                  <svg className="w-32 h-32" viewBox="0 0 100 100" fill="none">
                    <rect width="100" height="100" fill="white" />
                    <rect x="10" y="10" width="15" height="15" fill="black" />
                    <rect x="30" y="10" width="5" height="5" fill="black" />
                    <rect x="40" y="10" width="10" height="5" fill="black" />
                    <rect x="55" y="10" width="5" height="5" fill="black" />
                    <rect x="75" y="10" width="15" height="15" fill="black" />
                    <rect x="10" y="30" width="5" height="5" fill="black" />
                    <rect x="20" y="30" width="5" height="5" fill="black" />
                    <rect x="35" y="30" width="10" height="10" fill="black" />
                    <rect x="50" y="30" width="5" height="5" fill="black" />
                    <rect x="75" y="30" width="5" height="5" fill="black" />
                    <rect x="85" y="30" width="5" height="5" fill="black" />
                    <rect x="10" y="40" width="5" height="10" fill="black" />
                    <rect x="30" y="45" width="15" height="5" fill="black" />
                    <rect x="55" y="40" width="10" height="10" fill="black" />
                    <rect x="75" y="40" width="5" height="10" fill="black" />
                    <rect x="10" y="55" width="5" height="5" fill="black" />
                    <rect x="25" y="55" width="20" height="5" fill="black" />
                    <rect x="50" y="55" width="5" height="5" fill="black" />
                    <rect x="65" y="55" width="10" height="5" fill="black" />
                    <rect x="85" y="55" width="5" height="5" fill="black" />
                    <rect x="10" y="75" width="15" height="15" fill="black" />
                    <rect x="30" y="75" width="5" height="5" fill="black" />
                    <rect x="40" y="75" width="15" height="5" fill="black" />
                    <rect x="60" y="75" width="5" height="5" fill="black" />
                    <rect x="75" y="75" width="15" height="15" fill="black" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Código QR</h4>
                <p className="text-gray-600">Escanear para descargar directamente en tu móvil</p>
              </div>

              {/* Footer Note */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <p className="text-gray-700 text-center">
                  Desarrollo con estándares académicos y respaldo institucional
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
