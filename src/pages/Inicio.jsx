
export default function Inicio() {
  return (
    <div className="font-['Verdana','Tahoma','Geneva','sans-serif'] min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-400 text-gray-900 flex flex-col items-center justify-center ">
      <main className="flex flex-col md:flex-row items-center justify-between mt-32 w-11/12 max-w-4xl">

      {/* TEXTOS PRINCIPALES */}
        <div className="text-left max-w-lg space-y-6">
          <h1 className="text-6xl font-bold leading-tight font-['Georgia','Times_New_Roman','serif']">
            <span className="text-black">Controla tus</span> <br />
            <span className="text-amber-600">finanzas, evita</span> <br />
            <span className="text-amber-400">deudas</span>
          </h1>
          <p className="text-gray-600 text-lg ">
            App móvil para registro de ingresos y <br/>
            gastos con alertas preventivas
          </p>
         

          <div className="flex flex-wrap gap-8">
            <button className="bg-black text-amber-400 px-6 py-3 rounded-md font-medium hover:bg-gray-500 transition">
              Descarga ahora →
            </button>
            <button className="border border-gray-400 px-6 py-3 rounded-md hover:bg-gray-100 transition">
              Ver demostración
            </button>
          </div>

          <div className="bg-amber-50 text-amber-700 px-6 py-3 rounded-md inline-block mt-4 text-center text-sm">
            Transforma tu manejo financiero de reactivo a preventivo
          </div>
        </div>
      
        {/* TARJETA DE BALANCE */}
        <div className="bg-black text-white rounded-3xl p-6 mt-12 md:mt-0 w-full md:w-96 shadow-xl">
          <h2 className="text-amber-400 text-2xl font-semibold text-center mb-4">FinanSmart</h2>

          <div className="bg-amber-50 text-gray-800 rounded-md p-4 mb-4">
            <h3 className="font-semibold text-amber-700">Balance Total</h3>
            <p className="text-2xl font-bold text-amber-600">$2,450,000</p>
          </div>

          <div className="flex gap-4 mb-4">
            <div className="bg-green-100 text-green-800 rounded-md p-4 flex-1">
              <h3 className="font-semibold">Ingresos</h3>
              <p className="font-bold">$3,200,000</p>
            </div>
            <div className="bg-red-100 text-red-800 rounded-md p-4 flex-1">
              <h3 className="font-semibold">Gastos</h3>
              <p className="font-bold">$750,000</p>
            </div>
          </div>

          <div className="bg-amber-50 text-amber-800 rounded-md p-4 text-sm font-semibold">
            Alerta:Presupuesto alimentación al 80%
          </div>
        </div>
 
     </main>
    </div>
  );
}
