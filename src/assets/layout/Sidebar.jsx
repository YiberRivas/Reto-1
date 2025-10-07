import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    "nav-link py-2 px-3 text-white" +
    (isActive ? " active fw-semibold bg-light text-dark rounded" : "");

  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 bg-dark text-white vh-100"
      style={{ width: "250px", position: "fixed" }}
    >
      <h4 className="text-center mb-4"></h4>
      <Nav className="flex-column">
        <Nav.Link as={NavLink} to="/" className={linkClass}>
          <i className="bi bi-house-door me-2"></i> Inicio
        </Nav.Link>
        <Nav.Link as={NavLink} to="/agregar-producto" className={linkClass}>
          <i className="bi bi-plus-circle me-2"></i> Agregar producto
        </Nav.Link>
        <Nav.Link as={NavLink} to="/modificar-producto" className={linkClass}>
          <i className="bi bi-pencil-square me-2"></i> Modificar producto
        </Nav.Link>
        <Nav.Link as={NavLink} to="/eliminar-producto" className={linkClass}>
          <i className="bi bi-trash me-2"></i> Eliminar producto
        </Nav.Link>
        <Nav.Link as={NavLink} to="/listar-productos" className={linkClass}>
          <i className="bi bi-list-ul me-2"></i> Listar productos
        </Nav.Link>
      </Nav>
    </div>
  );
}
