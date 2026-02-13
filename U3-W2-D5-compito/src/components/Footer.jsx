import React from "react";
import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className=" text-center text-muted py-3 fixed-bottom border-top  bg-nav-color">
      <Container>
        <small>
          Prova a scrivere <strong>"UANM"</strong> oppure <strong>"NAPL"</strong>
        </small>
      </Container>
    </footer>
  );
}

export default Footer;
