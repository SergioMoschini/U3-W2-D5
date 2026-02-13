import React from "react";
import { Card } from "react-bootstrap";

function WeatherDetails({ weather }) {
  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title className="card-title">
          <strong> Che tempo fa oggi? </strong>
        </Card.Title>
        <Card.Text>
          <strong>La temperatura è di: </strong> {weather.main.temp}°C
        </Card.Text>
        <Card.Text>
          <strong> Ci sono nuvole? "(vediamo se puoi andare in piscina)": </strong> {weather.weather[0].description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default WeatherDetails;
