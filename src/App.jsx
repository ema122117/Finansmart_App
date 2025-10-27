// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import Nosotros from "./pages/Nosotros";
import Caracteristicas from "./pages/Caracteristicas"; // aunque sea .tsx, Vite lo entiende


const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/caracteristicas" element={<Caracteristicas />} />
      </Routes>
    </Router>
  );
};

export default App;
