// ES LA DEL GET
export type Entrada2 = {
  placa: string;
  fechaEntrada: string;
  idCelda: string;
  estado: "Abierto" | "Cerrado";
  fechaSalida?: string;   
};

//REGISTROOOOOOOOOOOOOOOOO
export type Entrada = {
  placa: string;
  idCelda: string;
};

export type Celdas = {
  _id: string;
  codigo: string;
};

const API_BASE_URL = "http://localhost:4000";
async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    console.error("Error en API:", response.status, text);
    throw new Error("Error en la petición al servidor");
  }

  return response.json() as Promise<T>;
}

// Obtener todas las entradas
export function obtenerEntradas(): Promise<Entrada2[]> {
  return request<Entrada2[]>("/api/movimientos");
}

// Obtener todas las celdas
export function obtenerCeldasDisponibles(): Promise<Celdas[]> {
  return request<Celdas[]>("/api/celdas/disponibles");
}

// Registrar una nueva entrada
export function registrarEntrada(entrada: Entrada): Promise<Entrada> {
  return request<Entrada>("/api/movimientos/entrada", {
    method: "POST",
    body: JSON.stringify(entrada),
  });
}

// Registrar salida por placa
export function registrarSalida(placa: string): Promise<Entrada> {
  console.log("registrarSalida called with placa:", placa);
  return request<Entrada>("/api/movimientos/salida", {
    method: "POST",
    body: JSON.stringify({ placa }),
  });
}
