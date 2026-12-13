import React, { createContext, useContext, useState } from "react";

import type { Lugar } from "@/types/Lugar";

interface LugaresContextType {
  lugares: Lugar[];
  agregarLugar: (lugar: Lugar) => void;
  eliminarLugar: (id: number) => void;
}

const LugaresContext = createContext<LugaresContextType | undefined>(undefined);

export function LugaresProvider({ children }: { children: React.ReactNode }) {
  const [lugares, setLugares] = useState<Lugar[]>([]);

  const agregarLugar = (lugar: Lugar) => {
    setLugares((anteriores) => [...anteriores, lugar]);
  };

  const eliminarLugar = (id: number) => {
    setLugares((anteriores) => anteriores.filter((lugar) => lugar.id !== id));
  };

  return (
    <LugaresContext.Provider
      value={{
        lugares,
        agregarLugar,
        eliminarLugar,
      }}
    >
      {children}
    </LugaresContext.Provider>
  );
}

export function useLugares() {
  const context = useContext(LugaresContext);

  if (!context) {
    throw new Error("useLugares debe utilizarse dentro de LugaresProvider");
  }

  return context;
}
