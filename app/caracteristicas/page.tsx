import { Header } from "@/components/header"

export default function CaracteristicasPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-[#0A0A0A] py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-serif text-6xl lg:text-7xl text-white leading-tight text-balance font-bold">
            ¿Qué ofrece <span className="text-[#E89B2C]">FinanSmart</span>?
          </h1>
          <p className="text-white text-lg mt-6 max-w-3xl mx-auto leading-relaxed">
            Descubre todas las herramientas que te ayudarán a tomar el control de tus finazas personales
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Content - Features List */}
            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  Registro simplificado de ingresos y gastos
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Añade tus tránsacciones de forma rápida e intuitiva. Solo unos toques y listo
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">Gestión de presupuestos por categoría</h3>
                <p className="text-gray-600 leading-relaxed">
                  Crea presupuestos personalizados para alimentación, entretenimiento y más.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  Alertas proactivas contra sobreendeudamiento
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Recibe notificaciones inteligentes antes de exceder tus límites de gasto.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  Dashboard visual con gráficos comprensibles
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Visualiza tus finanzas con gráficos simples y fáciles de etender.
                </p>
              </div>
            </div>

            {/* Right Content - Budget Cards */}
            <div className="flex justify-center lg:justify-end">
              <div className="bg-[#0A0A0A] rounded-3xl p-8 w-full max-w-md space-y-6">
                <h2 className="text-[#E89B2C] text-3xl font-bold text-center">FinanSmart</h2>

                <div className="space-y-4">
                  {/* Alimentación */}
                  <div className="bg-[#FEFBEC] rounded-2xl p-6">
                    <p className="text-gray-700 text-base font-medium mb-2">Alimentación</p>
                    <p className="text-gray-600 text-lg font-semibold">$450,000/$500,000</p>
                    <div className="mt-3 bg-gray-200 rounded-full h-2">
                      <div className="bg-[#E89B2C] h-2 rounded-full" style={{ width: "90%" }} />
                    </div>
                  </div>

                  {/* Transporte */}
                  <div className="bg-[#FEFBEC] rounded-2xl p-6">
                    <p className="text-gray-700 text-base font-medium mb-2">Transporte</p>
                    <p className="text-[#E89B2C] text-lg font-semibold">$250,000/$300,000</p>
                    <div className="mt-3 bg-gray-200 rounded-full h-2">
                      <div className="bg-[#E89B2C] h-2 rounded-full" style={{ width: "83%" }} />
                    </div>
                    <p className="text-[#C68A0B] text-sm font-medium mt-2">Alerta: 80% usado</p>
                  </div>

                  {/* Entretenimiento */}
                  <div className="bg-[#FEFBEC] rounded-2xl p-6">
                    <p className="text-gray-700 text-base font-medium mb-2">Entretenimiento</p>
                    <p className="text-gray-600 text-lg font-semibold">$80,000/$200,000</p>
                    <div className="mt-3 bg-gray-200 rounded-full h-2">
                      <div className="bg-gray-800 h-2 rounded-full" style={{ width: "40%" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
