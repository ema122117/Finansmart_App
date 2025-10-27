import React from 'react';

const Caracteristicas: React.FC = () => {
  return (
    <div className="min-h-screen bg-white pt-20 font-['Verdana','Tahoma','Geneva','sans-serif']">
      <div className="container mx-auto "></div>
       {/* Header Section */}
        <div className="border-8 border-black text-center  bg-black ">
          <h1 className="text-6xl font-bold leading-tight font-['Georgia','Times_New_Roman','serif']">
            <span className="text-white">¿Qué ofrece</span>
            <span className="text-amber-600"> Finan</span>
            <span className="text-amber-400">Smart?</span>
          </h1>
          <p className="text-lg text-white font-medium ">
            Descubre todas las herramientas que te ayudarán a tomar 
          </p>
          <p className="text-lg text-white font-medium ">
            el control de tus finazas personales
          </p>
        </div>




      {/* Contenido principal */}
      <div className="hero-gradient flex justify-between items-center px-32 py-8 ">
{/* ----------------------------------------------------------------------------------------------------------------------- */}

        {/* Características */}
        <div className=" space-y-4">
          {/* Primera característica */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Registro simplificado de ingresos y gastos
            </h3>
            <p className="text-gray-600">
              Añade tus transacciones de forma rápida e intuitiva. <br/> Solo unos toques y listo
            </p>
          </div>

          {/* Segunda característica */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Gestión de presupuestos por categoría
            </h3>
            <p className="text-gray-600">
              Crea presupuestos personalizados para alimentación, <br/> entretenimiento y más.
            </p>
          </div>

          {/* Tercera característica */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Alertas proactivas contra sobreendeudamiento
            </h3>
            <p className="text-gray-600">
              Recibe notificaciones inteligentes antes de exceder tus límites <br/> de gasto.
            </p>
          </div>

          {/* Cuarta característica */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Dashboard visual con gráficos comprensibles
            </h3>
            <p className="text-gray-600">
              Visualiza tus finanzas con gráficos simples y fáciles de atender.
            </p>
          </div>
        </div>

{/* ----------------------------------------------------------------------------------------------------------------------- */}
        {/* TARJETA DE BALANCE */}
        <div className="bg-black text-white rounded-3xl p-6 w-96 shadow-xl">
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
            Alerta: Presupuesto alimentación al 80%
          </div>
        </div>
      </div>
    </div>
  );
};

export default Caracteristicas;