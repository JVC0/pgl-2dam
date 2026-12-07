import { createContext, useContext, useState, type ReactNode } from "react";
type Tarea = { id: number; texto: string; completada: boolean };
type TareasContexto = {
  tareas: Tarea[];
  setTareas: React.Dispatch<React.SetStateAction<Tarea[]>>;
};
const TareasContext = createContext<TareasContexto | null>(null);
export function useTareas() {
  const valor = useContext(TareasContext);
  if (!valor) throw new Error("Falta el proveedor de tareas");
  return valor;
}
export default function TareasProvider({ children }: { children: ReactNode }) {
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: "Hacer fotocopias PGL", completada: false },
    { id: 2, texto: "Hace fotocopia", completada: false },
    { id: 3, texto: "Tarea app de dos pantalla", completada: false },
    { id: 4, texto: "Crea documento", completada: true },
    { id: 5, texto: "Gestionar la base de datos", completada: true },
  ]);
  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      {children}
    </TareasContext.Provider>
  );
}
