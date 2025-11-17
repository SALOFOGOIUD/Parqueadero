import { useState, useEffect } from "react";
import "./RegistrarEntrada.css";

import { obtenerCeldasDisponibles } from "../../service/parqueaderoService";
import type { Entrada, Celdas } from "../../service/parqueaderoService";

type Props = {
  onRegistrar: (entrada: Entrada) => void;
};

function RegistrarEntrada({ onRegistrar }: Props) {
  const [placa, setPlaca] = useState("");
  const [tipoVehiculo, setTipoVehiculo] = useState("Carro");
  const [celda, setCelda] = useState<string>("");
  const [celdas, setCeldas] = useState<Celdas[]>([]);

  const horaActual = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  // Cargar celdas desde API
  useEffect(() => {
    const fetchCeldas = async () => {
      try {
        const data = await obtenerCeldasDisponibles();
        setCeldas(data);

        if (data.length > 0) {
          setCelda(data[0]._id);
        }
      } catch (error) {
        console.error("Error cargando celdas:", error);
      }
    };

    fetchCeldas();
  }, []);

  const registrar = () => {
    if (!placa.trim()) {
      alert("La placa es obligatoria");
      return;
    }
    if (!celda) {
      alert("Selecciona una celda");
      return;
    }

    const nuevaEntrada: Entrada = {
      placa: placa.toUpperCase(),
      idCelda: celda,
    };

    onRegistrar(nuevaEntrada);

    setPlaca("");
  };

  return (
    <div className="register-card">
      <h2 className="register-title">REGISTRAR ENTRADA DE VEHÍCULO</h2>

      <div className="register-form">
        <div className="row full">
          <label>Placa</label>
          <input
            type="text"
            value={placa}
            onChange={(e) => setPlaca(e.target.value)}
            placeholder="ABC123"
          />
        </div>

        <div className="row">
          <label>Tipo de Vehículo</label>
          <select
            value={tipoVehiculo}
            onChange={(e) => setTipoVehiculo(e.target.value)}
          >
            <option>Carro</option>
            <option>Moto</option>
          </select>
        </div>

        <div className="row">
          <label>Celda Disponible</label>
          <select value={celda} onChange={(e) => setCelda(e.target.value)}>
            {celdas.map((c) => (
              <option key={c._id} value={c._id}>
                {c.codigo} {/* mostrará A1, B2, D3, etc */}
              </option>
            ))}
          </select>
        </div>

        <div className="row">
          <label>Hora de Entrada</label>
          <div className="hora-box">{horaActual}</div>
        </div>

        <div className="row full row-buttons">
          <button className="btn-primary" onClick={registrar}>
            Registrar Entrada
          </button>
        </div>
      </div>
    </div>
  );
}

export default RegistrarEntrada;
