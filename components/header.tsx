"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export function Header() {
  const pathname = usePathname()

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0A0A0A] rounded-lg flex items-center justify-center">
              <span className="text-[#E89B2C] text-2xl font-bold italic">f</span>
            </div>
            <span className="text-xl font-semibold text-[#0A0A0A]">FinanSmart</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`text-[#0A0A0A] hover:text-[#E89B2C] transition-colors relative pb-1 ${
                pathname === "/" ? "font-bold" : ""
              }`}
            >
              Inicio
              {pathname === "/" && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0A0A0A]" />}
            </Link>
            <Link
              href="/caracteristicas"
              className={`text-[#0A0A0A] hover:text-[#E89B2C] transition-colors relative pb-1 ${
                pathname === "/caracteristicas" ? "font-bold" : ""
              }`}
            >
              Características
              {pathname === "/caracteristicas" && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0A0A0A]" />
              )}
            </Link>
            <Link
              href="/nosotros"
              className={`text-[#0A0A0A] hover:text-[#E89B2C] transition-colors relative pb-1 ${
                pathname === "/nosotros" ? "font-bold" : ""
              }`}
            >
              Nosotros
              {pathname === "/nosotros" && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0A0A0A]" />}
            </Link>
          </nav>

          {/* CTA Button */}
          <Button className="bg-[#0A0A0A] text-[#E89B2C] hover:bg-[#1A1A1A] px-6 py-2 rounded-lg font-medium">
            Descarga ahora
          </Button>
        </div>
      </div>
    </header>
  )
}
