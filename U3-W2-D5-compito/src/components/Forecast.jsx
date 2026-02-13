import { Card } from "react-bootstrap";

function Forecast({ forecast }) {
  return (
    <div className="py-4">
      <h2>Previsioni per 5 giorni</h2>
      {forecast.map((item) => (
        <Card className="mb-2" key={item.dt}>
          <Card.Body>
            <Card.Title className="card-title">
              {new Date(item.dt_txt).toLocaleString("it-IT", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </Card.Title>

            <Card.Text>
              <strong>Temperatura:</strong> {item.main.temp}°C
              <br />
              <strong>Descrizione:</strong> {item.weather[0].description}
              {","}
              {item.weather[0].description === "clear sky" ? " daje si va in piscina" : null}
              {item.weather[0].description === "overcast clouds" || item.weather[0].description === "scattered clouds" ? " mi sa che te ne stai a casa" : null}
              {item.weather[0].description === "few clouds" || item.weather[0].description === "broken clouds"
                ? " vai in piscina, ma portati l'ombrello"
                : null}
              {item.weather[0].description.includes("rain") ? " stattene a casa a guardare il ritorno del re" : null}
            </Card.Text>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}

export default Forecast;
