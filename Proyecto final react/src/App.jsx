// src/App.jsx
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css"; 

function App() {
  const [paises, setPaises] = useState([]);

  useEffect(() => {
    const urlAPI =
      "https://restcountries.com/v3.1/all?fields=name,flags,capital,population";
    fetch(urlAPI)
      .then((res) => res.json())
      .then((data) => {
        setPaises(data);
      })
      .catch((err) => console.error("Error cargando países:", err));
  }, []);

  return (
    <div className="container my-4" style={{ fontFamily: "Comic Sans MS" }}>
      <h1 className="text-center mb-4">
        Lista de Países – Armando Emmanuel Aragon Nava
      </h1>

      <ul className="list-group shadow">
        {paises.map((pais, index) => (
          <li
            key={pais.name.common}
            className="list-group-item d-flex align-items-center justify-content-between pais-item"
          >
            <div className="d-flex align-items-center">
              <span className="badge bg-primary me-3">{index + 1}</span>
              <img
                src={pais.flags.svg}
                alt={`Bandera de ${pais.name.common}`}
                style={{
                  width: "40px",
                  height: "25px",
                  marginRight: "10px",
                  border: "1px solid #ccc",
                }}
              />
              <strong>{pais.name.common}</strong>
            </div>
            <span className="text-muted">
              {pais.population.toLocaleString()} habitantes
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;