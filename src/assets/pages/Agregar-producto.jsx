import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { crearProducto } from "../../services/productosService";

export default function AgregarProducto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    precio: "",
    cantidad: "",
    descripcion: "",
    categoria: "",
  });

  const [mensaje, setMensaje] = useState(null);
  const [guardando, setGuardando] = useState(false);

  function limpiar() {
    setFormulario({
      nombre: "",
      precio: "",
      cantidad: "",
      descripcion: "",
      categoria: "",
    });
  }

  async function guardar() {
    setGuardando(true);
    try {
      await crearProducto(formulario);
      setMensaje({ tipo: "success", texto: "✅ Producto agregado correctamente." });
      limpiar();
      setTimeout(() => setMensaje(null), 2000);
    } catch (e) {
      setMensaje({ tipo: "danger", texto: "❌ " + e.message });
      setTimeout(() => setMensaje(null), 2000);
    } finally {
      setGuardando(false);
      
    }
  }

  return (
    <Container className="py-4">
      <h2>Agregar producto</h2>

      {mensaje && (
        <Alert
          variant={mensaje.tipo}
          onClose={() => setMensaje(null)}
          dismissible
        >
          {mensaje.texto}
        </Alert>
      )}

      <Form className="border rounded p-3 bg-body">
        <Row className="mb-3">
          <Form.Group as={Col} md={6} controlId="nombre">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              value={formulario.nombre}
              placeholder="Ej: Lavadora"
              onChange={(e) =>
                setFormulario({ ...formulario, nombre: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group as={Col} md={6} controlId="precio">
            <Form.Label>Precio</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              value={formulario.precio}
              placeholder="0"
              onChange={(e) =>
                setFormulario({ ...formulario, precio: e.target.value })
              }
            />
          </Form.Group>
        </Row>

        <Row className="mb-3">
          <Form.Group as={Col} md={6} controlId="cantidad">
            <Form.Label>Cantidad</Form.Label>
            <Form.Control
              type="number"
              value={formulario.cantidad}
              placeholder="0"
              onChange={(e) =>
                setFormulario({ ...formulario, cantidad: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group as={Col} md={6} controlId="categoria">
            <Form.Label>Categoría</Form.Label>
            <Form.Select
              value={formulario.categoria}
              onChange={(e) =>
                setFormulario({ ...formulario, categoria: e.target.value })
              }
            >
              <option value="">-- Selecciona una categoría --</option>
              <option value="Electrónicos">Electrónicos</option>
              <option value="Electrodomésticos">Electrodomésticos</option>
              <option value="Muebles">Muebles</option>
              <option value="Ropa">Ropa</option>
              <option value="Deportes">Deportes</option>
            </Form.Select>
          </Form.Group>
        </Row>

        <Row className="mb-3">
          <Form.Group as={Col} controlId="descripcion">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={formulario.descripcion}
              placeholder="Opcional"
              onChange={(e) =>
                setFormulario({ ...formulario, descripcion: e.target.value })
              }
            />
          </Form.Group>
        </Row>

        <div className="d-flex gap-2">
          <Button onClick={guardar} disabled={guardando}>
            {guardando ? "Guardando..." : "Agregar"}
          </Button>
          <Button
            variant="secondary"
            type="button"
            onClick={limpiar}
            disabled={guardando}
          >
            Limpiar
          </Button>
        </div>
      </Form>
    </Container>
  );
}
