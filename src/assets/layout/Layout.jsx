import { useState } from "react";
import { Navbar, Container, Row, Col, Button, Offcanvas } from "react-bootstrap";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <div className="bg-light min-vh-100">
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container fluid>
          <Button
            variant="outline-light"
            className="d-lg-none me-2"
            onClick={() => setShowSidebar(true)}
          >
            ☰
          </Button>
          <Navbar.Brand>Gestión</Navbar.Brand>
        </Container>
      </Navbar>

      <Container fluid>
        <Row>
          <Col
            lg={2}
            className="d-none d-lg-block p-0 border-end bg-white"
            style={{ minHeight: "calc(100vh - 56px)" }}
          >
            <Sidebar />
          </Col>

          <Col lg={10} className="p-3">
            {children}
          </Col>
        </Row>
      </Container>

      <Offcanvas show={showSidebar} onHide={() => setShowSidebar(false)} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menú</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          <Sidebar onNavigate={() => setShowSidebar(false)} />
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
}
