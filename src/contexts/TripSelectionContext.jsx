import { createContext, useContext, useState } from "react";

// Conserva las opciones al navegar entre resultados y resumen.
export const TripSelectionContext = createContext(null);

export function TripSelectionProvider({ children }) {
  const [selection, setSelection] = useState({
    destination: null,
    flight: null,
    hotel: null,
    fechaIda: null,
    fechaVuelta: null,
    pasajeros: 1,
  });

  function selectOption(
    type,
    { option, destination, fechaIda, fechaVuelta, pasajeros },
  ) {
    setSelection((current) => {
      const sameDestination = current.destination?.id === destination.id;
      return {
        destination,
        fechaIda,
        fechaVuelta,
        pasajeros,
        flight:
          type === "flight" ? option : sameDestination ? current.flight : null,
        hotel:
          type === "hotel" ? option : sameDestination ? current.hotel : null,
      };
    });
  }

  function clearOption(type) {
    setSelection((current) => ({ ...current, [type]: null }));
  }

  return (
    <TripSelectionContext.Provider
      value={{ selection, selectOption, clearOption }}
    >
      {children}
    </TripSelectionContext.Provider>
  );
}

export function useTripSelection() {
  const context = useContext(TripSelectionContext);
  if (!context)
    throw new Error(
      "useTripSelection debe usarse dentro de TripSelectionProvider",
    );
  return context;
}
