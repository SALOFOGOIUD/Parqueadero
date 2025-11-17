// src/App.tsx
import { useState, useEffect } from "react";
import "./App.css";

import Bienvenida from "./components/welcome/Bienvenida";
import RegistrarEntrada from "./components/register/RegistrarEntrada";
import RegistrarSalida from "./components/salida/RegistrarSalida";
import TablaEntradas from "./components/Tabla/TablaEntradas";

import type { Entrada } from "./service/parqueaderoService";
import {
  obtenerEntradas,
  registrarEntrada,
  registrarSalida,
} from "./service/parqueaderoService";

function App() {
  const [showRegister, setShowRegister] = useState(false);
  const [entradas, setEntradas] = useState<Entrada[]>([]);

  useEffect(() => {
    if (!showRegister) return;

    obtenerEntradas()
      .then((data) => setEntradas(data))
      .catch((err) => console.error("Error cargando entradas", err));
  }, [showRegister]);

  const agregarEntrada = async (nueva: Entrada) => {
    try {
      const guardada = await registrarEntrada(nueva);
      setEntradas((prev) => [guardada, ...prev]);
    } catch (error) {
      console.error(error);
      alert("No se pudo registrar la entrada");
    }
  };

  const manejarSalida = async (placa: string) => {
    try {
      const actualizada = await registrarSalida(placa);
      setEntradas((prev) =>
        prev.map((e) =>
          e.placa === actualizada.placa
            ? actualizada
            : e
        )
      );
    } catch (error) {
      console.error(error);
      alert("No se pudo registrar la salida");
    }
  };

  return (
    <div className="app-root">
      {!showRegister ? (
        <Bienvenida onContinue={() => setShowRegister(true)} />
      ) : (
        <div className="app-content">
          {/* Bloque grande: entrada */}
          <RegistrarEntrada onRegistrar={agregarEntrada} />

          {/* Fila de módulos pequeños (por ahora solo salida, luego puedes meter otros) */}
          <div className="modules-row">
            <RegistrarSalida onSalida={manejarSalida} />
          </div>

          {/* Tabla al final */}
          <TablaEntradas datos={entradas} />
        </div>
      )}
    </div>
  );
}

export default App;
