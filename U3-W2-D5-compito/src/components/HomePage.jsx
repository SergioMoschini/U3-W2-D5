import React from "react";
import { Container } from "react-bootstrap";
import MyForm from "./MyForm";

function HomePage() {
  return (
    <Container className="py-4 ">
      <h1 className="text-center fs-3">
        Benvenuto a <span className="p-1 bg-nav-color rounded">CanGoPool!</span> <br />
        Verifichiamo insieme che tu possa andare o meno a farti un bagno nelle piscine della tua città!
      </h1>

      <MyForm />
    </Container>
  );
}

export default HomePage;
