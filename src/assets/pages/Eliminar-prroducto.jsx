import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { eliminarProducto } from "../../services/productosService";

export default function EliminarProducto() {
  const [productoId, setProductoId] = useState("");
  const [mensaje, setMensaje] = useState(null);

  async function eliminar() {
    if (!productoId) {
      setMensaje({ tipo: "danger", texto: "Por favor ingresa un ID de producto." });
      setTimeout(() => setMensaje(null), 2000);
      return;
    }

    try {
      // 🔍 Verificar si el producto existe antes de eliminar
      const resCheck = await fetch(`http://localhost:5000/api/productos/${productoId}`);
      if (!resCheck.ok) {
        throw new Error("Producto no encontrado.");
      }

      // 🗑️ Eliminar el producto
      await eliminarProducto(productoId);
      setMensaje({ tipo: "success", texto: "Registro eliminado con éxito." });
      setProductoId("");
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e.message || "Error al eliminar el producto." });
    } finally {
      // ⏱️ Ocultar mensaje tras 2 segundos
      setTimeout(() => setMensaje(null), 2000);
    }
  }

  return (
    <Container className="py-4">
      <h2>Eliminar Producto</h2>

      <div className="border rounded p-3 bg-body">
        <Row>
          <Col md={11}>
            <Form.Group controlId="productoId">
              <Form.Control
                type="text"
                placeholder="Id del producto"
                value={productoId}
                onChange={(e) => setProductoId(e.target.value)}
              />
            </Form.Group>
          </Col>

          <Col md={1}>
            <Button variant="danger" onClick={eliminar}>
              Eliminar
            </Button>
          </Col>
        </Row>
      </div>

      {/* 🔔 Alerta de éxito o error */}
      {mensaje && (
        <Row className="mt-3">
          <Col md={12}>
            <Alert variant={mensaje.tipo} className="py-2">
              {mensaje.texto}
            </Alert>
          </Col>
        </Row>
      )}
    </Container>
  );
}
