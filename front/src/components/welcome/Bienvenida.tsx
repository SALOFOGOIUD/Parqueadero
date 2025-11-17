import "./Bienvenida.css";

export type BienvenidaProps = {
  onContinue: () => void;
};

function Bienvenida({ onContinue }: BienvenidaProps) {
  return (
    <div className="bienvenida-card">
      <h1>Autos Colombia</h1>
      <p>Bienvenido al sistema de registro de parqueadero.</p>

      <button className="btn-primary" onClick={onContinue}>
        Ir al módulo de registro
      </button>
    </div>
  );
}

export default Bienvenida;
