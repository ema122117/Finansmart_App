import AppStore from '../assets/AppStore.png';
import PlayStore from '../assets/PlayStore.png';
const Nosotros = () => {
  return (
    <div className="min-h-screen bg-white pt-20 font-['Verdana','Tahoma','Geneva','sans-serif']">
      <div className="container mx-auto ">
        {/*-------------------------------------------------------------------------------------- */}
        {/* Header Section */}
        <div className="border-8 border-black text-center  bg-black ">
          <h1 className="text-6xl font-bold leading-tight font-['Georgia','Times_New_Roman','serif']">
            <span className="text-white">Comienza</span>
            <span className="text-amber-600"> Hoy</span>
            <span className="text-amber-400"> tu</span>
          </h1>
          <p className="text-lg text-white font-medium ">
            Únete a los primeros usuarios y toma el control de tus
          </p>
          <p className="text-lg text-white font-medium ">
            finanzas personales
          </p>
        </div>
        {/*-------------------------------------------------------------------------------------- */}


        {/*-------------------------------------------------------------------------------------- */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mt-8">
          {/*-------------------------------------------------------------------------------------- */}
          {/* Columna izquierda - Formulario Beta */}
          <div>
            <div className="border border-gray-200 rounded-2xl text-center p-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                Acceso Beta Gratuito
              </h2>
              <p className="text-gray-500 m-0">
                Se uno de los primeros en probar FinanSmart
              </p>


              {/* Formulario */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 mt-8">
                    Ingresa tu correo electrónico
                  </h3>
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <button className="w-full bg-black text-amber-400 py-3 rounded-lg font-semibold hover:bg-gray-800 transition duration-300">

                  Descarga ahora
                </button>

                <p className="text-sm text-gray-500 text-center">
                  Al registrarte, aceptas recibir actualizaciones sobre FinanSmart
                </p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-gray-100 rounded-lg">
              <p className="text-sm text-gray-600 text-center">
                Desarrollo con estándares académicos y respaldo institucional
              </p>
            </div>
          </div>
          {/*-------------------------------------------------------------------------------------- */}
          {/* Columna derecha - Tiendas de apps */}
          <div className='text-center'>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              También disponible en tiendas de apps
            </h2>
            <p className="text-gray-600 mb-8">
              Descarga directamente desde tu tienda favorita
            </p>

            {/* Botones de tiendas */}
            <div className=" max-w-6xl mx-auto grid md:grid-cols-2 gap-5 ">

              <button className="border border-gray-200 rounded-2xl text-center p-4 hover:bg-gray-50 transition duration-300 flex items-center justify-center gap-2">
                <img
                  src={PlayStore}
                  alt="App Store"
                  className="h-16 w-auto"
                />
                <span>Disponible en PlayStore</span>
              </button>


              <button className="border border-gray-200 rounded-2xl text-center p-4 hover:bg-gray-50 transition duration-300 flex items-center justify-center gap-2">
                <img
                  src={AppStore}
                  alt="App Store"
                  className="h-14 w-auto"
                />
                <span>Disponible en App Store</span>
              </button>

            </div>

            {/* Sección QR */}
            <div className="border border-gray-200 rounded-2xl text-center p-4 mt-8">
              <div className="bg-gray-200 rounded-lg p-8 inline-block mb-4">
                <div className="w-32 h-32 bg-white border-2 border-dashed border-gray-400 rounded flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Código QR</span>
                </div>
              </div>
              <p className="text-lg font-semibold text-gray-900 mb-3" >Código QR</p>
              <p className="text-gray-600 font-medium">
                Escanear para descargar directamente en tu móvil
              </p>
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};

export default Nosotros;