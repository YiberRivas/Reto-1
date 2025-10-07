import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { useState } from "react";
import { obtenerProducto, modificarProducto } from "../../services/productosService";

export default function ModificarProducto() {
  const [productoId, setProductoId] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formulario, setFormulario] = useState({
    nombre: "",
    precio: "",
    cantidad: 0,
    categoria: "",
    descripcion: "",
  });

  const categorias = [
    "Electrodomésticos",
    "Tecnología",
    "Hogar",
    "Deportes",
    "Ropa",
  ];

  function limpiar() {
    setFormulario({
      nombre: "",
      precio: "",
      cantidad: 0,
      categoria: "",
      descripcion: "",
    });
    setProductoId("");
  }

  // 🔍 Buscar producto por ID
  async function buscar() {
    try {
      const data = await obtenerProducto(productoId);
      setFormulario({
        nombre: data.nombre || "",
        precio: data.precio || "",
        cantidad: data.cantidad ?? 0,
        categoria: data.categoria || "",
        descripcion: data.descripcion || "",
      });
      setMensaje({ tipo: "success", texto: "Producto encontrado." });
    } catch (e) {
      setMensaje({ tipo: "danger", texto: "Producto no encontrado." });
    } finally {
      // 🔸 Cerrar mensaje automáticamente en 2s
      setTimeout(() => setMensaje(null), 2000);
    }
  }

  // 💾 Guardar cambios
  async function guardar() {
    setGuardando(true);
    try {
      await modificarProducto(productoId, formulario);
      setMensaje({ tipo: "success", texto: "Producto modificado correctamente." });
      limpiar();
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e?.message || "Error al modificar el producto." });
    } finally {
      setGuardando(false);
      setTimeout(() => setMensaje(null), 2000);
    }
  }

  return (
    <Container className="py-4">
      <h2>Modificar Producto</h2>

      {/* Buscar producto por ID */}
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
            <Button onClick={buscar} disabled={!productoId}>
              Buscar
            </Button>
          </Col>
        </Row>
      </div>

      {/* Mostrar alertas */}
      {mensaje && (
        <Row className="mt-3">
          <Col md={12}>
            <Alert
              variant={mensaje.tipo}
              className="py-2"
            >
              {mensaje.texto}
            </Alert>
          </Col>
        </Row>
      )}

      {/* Formulario de modificación */}
      <Row className="mt-3">
        <Col md={12}>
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
                    setFormulario({
                      ...formulario,
                      cantidad: e.target.value,
                    })
                  }
                />
              </Form.Group>

              <Form.Group as={Col} md={6} controlId="categoria">
                <Form.Label>Categoría</Form.Label>
                <Form.Select
                  value={formulario.categoria}
                  onChange={(e) =>
                    setFormulario({
                      ...formulario,
                      categoria: e.target.value,
                    })
                  }
                >
                  <option value="">-- Selecciona una categoría --</option>
                  {categorias.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Row>

            <Row className="mb-3">
              <Form.Group as={Col} md={12} controlId="descripcion">
                <Form.Label>Descripción</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  value={formulario.descripcion}
                  placeholder="Opcional"
                  onChange={(e) =>
                    setFormulario({
                      ...formulario,
                      descripcion: e.target.value,
                    })
                  }
                />
              </Form.Group>
            </Row>

            <div className="d-flex gap-2">
              <Button onClick={guardar} disabled={guardando || !productoId}>
                {guardando ? "Guardando..." : "Guardar"}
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
        </Col>
      </Row>
    </Container>
  );
}
