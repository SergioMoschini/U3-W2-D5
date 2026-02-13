import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function ErrorPage() {
  return (
    <Container className="py-5 text-center">
      <h1 className="bg-danger m-0 mb-3">404</h1>
      <div className="mordor-container m-auto">
        <img className="img-fluid" src="../src/assets/mordor.png" alt="" />
      </div>
      <p className="bg-danger mt-3">
        <strong>Citta' non trovata </strong>
      </p>
      <p className="bg-warning mb-0">
        <strong>Controlla di aver scritto correttamente il nome della città</strong>
      </p>
      <p className="bg-warning mt-0">Se hai scritto correttamente il nome della città significa che il luogo che cerchi non è presente nel nostro database.</p>
      <p className="bg-danger mb-5">
        PS: <strong>NON E'COLPA MIA SE ABITI NELLE MINIERE DI MORIA O CASTELLAMMARE</strong>
      </p>
      <Link to="/" className="text-decoration-none text-black p-3 bg-nav-color">
        Torna alla Homepage
      </Link>
    </Container>
  );
}
export default ErrorPage;
