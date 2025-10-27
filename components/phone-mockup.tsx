import type React from "react"

interface PhoneMockupProps {
  children: React.ReactNode
}

export function PhoneMockup({ children }: PhoneMockupProps) {
  return (
    <div className="relative w-full max-w-[450px] mx-auto">
      {/* Rounded square container */}
      <div className="relative bg-[#0A0A0A] rounded-3xl p-8 shadow-2xl">{children}</div>
    </div>
  )
}
