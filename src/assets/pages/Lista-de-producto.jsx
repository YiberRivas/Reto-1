import { useEffect, useState } from "react";
import { Table, Container, Alert, Button } from "react-bootstrap";
import { listarProductos, eliminarProducto } from "../../services/productosService";

export default function ListaProductos() {
  const [productos, setProductos] = useState([]);
  const [mensaje, setMensaje] = useState(null);

  async function cargar() {
    try {
      const data = await listarProductos();
      setProductos(data);
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e.message });
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function handleEliminar(id) {
    if (!window.confirm("¿Seguro que quieres eliminar este producto?")) return;

    try {
      await eliminarProducto(id);
      setMensaje({ tipo: "success", texto: "Producto eliminado correctamente" });
      cargar();
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e.message });
    }
  }

  return (
    <Container className="py-4">
      <h2>Lista de Productos</h2>

      {mensaje && (
        <Alert
          variant={mensaje.tipo}
          onClose={() => setMensaje(null)}
          dismissible
        >
          {mensaje.texto}
        </Alert>
      )}

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Categoría</th> {/* 👈 Nueva columna */}
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id_producto}>
              <td>{p.id_producto}</td>
              <td>{p.nombre}</td>
              <td>{p.descripcion}</td>
              <td>${p.precio}</td>
              <td>{p.cantidad}</td>
              <td>{p.categoria || "Sin categoría"}</td> {/* 👈 Muestra la categoría */}
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleEliminar(p.id_producto)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}
