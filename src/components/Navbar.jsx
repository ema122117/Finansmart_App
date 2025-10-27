import { Link, useNavigate, useLocation } from "react-router-dom";
import Logo from "../assets/Logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Hook para obtener la ruta actual

  return (
    <nav className="absolute top-0 left-0 w-full flex justify-between items-center py-5 px-10 bg-white shadow-sm font-['Verdana','Tahoma','Geneva','sans-serif']">
      <div className="flex items-center space-x-2">
        <Link to="/" className="flex items-center space-x-2">
          <img 
            src={Logo} 
            alt="FinanSmart Logo" 
            className="h-10 w-auto"
          />
          <span className="font-bold text-lg">FinanSmart</span> 
        </Link>
      </div>

      <div className="flex space-x-8 text-black font-medium">
        <Link 
          to="/" 
          className={`border-b-2 transition-colors ${
            location.pathname === "/" ? "border-black" : "border-transparent hover:border-black"
          }`}
        >
          Inicio
        </Link>
        <Link 
          to="/nosotros" 
          className={`border-b-2 transition-colors ${
            location.pathname === "/nosotros" ? "border-black" : "border-transparent hover:border-black"
          }`}
        >
          Nosotros
        </Link>
        <Link 
          to="/caracteristicas" 
          className={`border-b-2 transition-colors ${
            location.pathname === "/caracteristicas" ? "border-black" : "border-transparent hover:border-black"
          }`}
        >
          Características
        </Link>
      </div>

      <button className="bg-black text-amber-400 px-5 py-2 rounded-md font-medium hover:bg-gray-800 transition">
        Descarga ahora
      </button>
    </nav>
  );
};

export default Navbar;