import React from "react";
import { Navbar, Container } from "react-bootstrap";

function MyNavbar({ claim }) {
  return (
    <Navbar className="px-3 mb-4 bg-nav-color">
      <i className="bi bi-cloud-sun-fill text-warning fs-4 me-2"></i>

      <Navbar.Brand href="/" className="me-auto fs-3 fw-bold">
        CanGoPool
      </Navbar.Brand>

      <Container className="justify-content-end">
        <span className="text-muted">{claim}</span>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;
