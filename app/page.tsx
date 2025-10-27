import { Header } from "@/components/header"
import { ActionButtons } from "@/components/inicio/action-buttons"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-gray-200 via-gray-100 to-white" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <h1 className="font-serif text-7xl lg:text-8xl leading-tight text-balance font-bold">
                <span className="text-[#0A0A0A]">Controla tus </span>
                <span className="text-[#D37709]">finanzas</span>
                <span className="text-[#C68A0B]">, evita deudas</span>
              </h1>

              <p className="text-lg text-gray-700 leading-relaxed">
                App móvil para registro de ingresos y gastos con alertas preventivas
              </p>

              <ActionButtons />

              <div className="bg-[#FFF9E6] border-l-4 border-[#E89B2C] p-6 rounded-lg">
                <p className="text-[#E89B2C] font-medium text-center">
                  Trasforma tu manejo finaciero de reactivo a preventivo
                </p>
              </div>
            </div>

            {/* Right Content - Stats Card */}
            <div className="flex justify-center">
              <div className="bg-[#0A0A0A] rounded-3xl p-8 w-full max-w-md space-y-6">
                <h2 className="text-[#E89B2C] text-3xl font-bold text-center">FinanSmart</h2>

                {/* Balance Total */}
                <div className="bg-[#FFF4E6] rounded-2xl p-6">
                  <p className="text-gray-700 text-sm font-medium mb-2">Balance Total</p>
                  <p className="text-[#E89B2C] text-3xl font-bold">$2,450,000</p>
                </div>

                {/* Ingresos y Gastos */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#E8F5E9] rounded-2xl p-6">
                    <p className="text-gray-700 text-sm font-medium mb-2">Ingresos</p>
                    <p className="text-[#2E7D32] text-xl font-bold">$3,200,000</p>
                  </div>
                  <div className="bg-[#FFEBEE] rounded-2xl p-6">
                    <p className="text-gray-700 text-sm font-medium mb-2">Gastos</p>
                    <p className="text-[#C62828] text-xl font-bold">$750,000</p>
                  </div>
                </div>

                {/* Alerta */}
                <div className="bg-[#FFF9E6] rounded-2xl p-6">
                  <p className="text-[#C68A0B] text-sm font-semibold text-center">
                    Alerta: Presupuesto alimentación al 80%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
