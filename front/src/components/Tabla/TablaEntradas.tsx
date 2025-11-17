import "./TablaEntradas.css";
import type { Entrada2 } from "../../service/parqueaderoService";

type Props = {
  datos: Entrada2[];
};

function TablaEntradas({ datos }: Props) {
  return (
    <div className="tabla-card">
      <h3>Entradas Recientes</h3>

      <table className="tabla">
        <thead>
          <tr>
            <th>Placa</th>
            <th>Hora Entrada</th>
            <th>Celda</th>
            <th>Estado</th>
            <th>Hora Salida</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((item, index) => (
            <tr key={index}>
              <td>{item.placa}</td>
              <td>{item.fechaEntrada}</td>
              <td>{item.idCelda}</td>
              <td>{item.estado}</td>
              <td>{item.fechaSalida ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaEntradas;
