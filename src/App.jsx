import { Routes, Route } from "react-router-dom";
import Layout from "./assets/layout/Layout.jsx";

import Inicio from "./assets/pages/Inicio.jsx";
import AgregarProducto from "./assets/pages/Agregar-producto.jsx";
import ModificarProducto from "./assets/pages/Modificar-producto.jsx";
import EliminarProducto from "./assets/pages/Eliminar-prroducto.jsx";
import ListarProducto from "./assets/pages/Lista-de-producto.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/agregar-producto" element={<AgregarProducto />} />
        <Route path="/modificar-producto" element={<ModificarProducto />} />
        <Route path="/eliminar-producto" element={<EliminarProducto />} />
        <Route path="/listar-productos" element={<ListarProducto />} />

      </Routes>
    </Layout>
  );
}
