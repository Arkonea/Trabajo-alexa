import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Productos from "./componentes/Productos";
import CrearProducto from "./componentes/Crearproducto";

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Productos />} />
          <Route path="/crearProducto" element={<CrearProducto />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App