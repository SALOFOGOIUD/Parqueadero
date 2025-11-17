import { useState } from "react";
import "./RegistrarSalida.css";

type RegistrarSalidaProps = {
  onSalida: (placa: string) => Promise<void> | void;
};

function RegistrarSalida({ onSalida }: RegistrarSalidaProps) {
  const [placaSalida, setPlacaSalida] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarClick = async () => {
    if (!placaSalida.trim()) {
      alert("Ingresa la placa del vehículo");
      return;
    }

    try {
      setCargando(true);
      await onSalida(placaSalida.toUpperCase());
      setPlacaSalida("");
    } catch (err) {
      console.error(err);
      alert("No se pudo registrar la salida");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="salida-card">
      <h3>Registrar salida de vehículo</h3>

      <label>Placa</label>
      <input
        type="text"
        value={placaSalida}
        onChange={(e) => setPlacaSalida(e.target.value)}
        placeholder="ABC123"
      />

      <button
        className="btn-salida-main"
        onClick={manejarClick}
        disabled={cargando}
      >
        {cargando ? "Registrando..." : "Registrar salida"}
      </button>
    </div>
  );
}

export default RegistrarSalida;
