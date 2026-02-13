import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function MyForm() {
  const [city, setCity] = useState("");

  return (
    <div className="form-wrapper">
      <Form onSubmit={(e) => e.preventDefault()} className="city-form">
        <h2 className="text-center mb-4">Cerca una città</h2>

        <Form.Group className="mb-4">
          <Form.Control type="text" placeholder="Inserisci una città" value={city} onChange={(e) => setCity(e.target.value)} className="custom-input" />
        </Form.Group>

        <div className="d-flex justify-content-center">
          <Link to={city.trim().toUpperCase() === "UANM" || city.trim().toUpperCase() === "NAPL" ? `/details/NAPOLI` : `/details/${city.trim()}`}>
            <Button className="btn-search">Cerca</Button>
          </Link>
        </div>
      </Form>
    </div>
  );
}

export default MyForm;
