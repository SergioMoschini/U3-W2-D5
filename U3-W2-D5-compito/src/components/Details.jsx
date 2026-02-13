import React, { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import WeatherDetails from "./WeatherDetails";
import Forecast from "./Forecast";
import { Container, Spinner, Alert, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const myapikey = "1f6d80a9f986d3ef0f8760677fe6965f";

function Details() {
  const navigate = useNavigate();
  const { city } = useParams();
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function Navigation() {
    return navigate("/ErrorPage");
  }

  useEffect(() => {
    const fetching = async () => {
      setLoading(true);
      setError("");
      try {
        //con questa fetch recupero il meteo attuale
        const firstRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${myapikey}&units=metric`);
        if (firstRes.ok) {
          const firstData = await firstRes.json();
          setCurrentWeather(firstData);
        } else {
          Navigation();
          throw new Error("Errore nel recupero del meteo attuale");
        }

        //con quest'altra recupero solamente i 5 giorni
        const secondRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${myapikey}&units=metric`);
        if (secondRes.ok) {
          const secondData = await secondRes.json();

          const fiveForecast = secondData.list.filter((item) => item.dt_txt.includes("12:00:00"));

          setForecast(fiveForecast);
        } else {
          throw new Error("Errore nel recupero delle previsioni");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetching();
  }, [city]);

  if (loading) {
    return (
      <Container className="py-4">
        <Spinner animation="border" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h1 className="mb-2">Previsioni {city.toLocaleUpperCase()}</h1>
        <Link to="/">
          <Button>Homepage</Button>
        </Link>
      </div>
      <WeatherDetails weather={currentWeather} />
      <Forecast forecast={forecast} />
    </Container>
  );
}

export default Details;
