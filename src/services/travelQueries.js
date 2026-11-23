import { gql } from "@apollo/client";

// Consulta los vuelos y hoteles del destino y las fechas seleccionadas.
export const TRAVEL_OPTIONS = gql`
  query GetTravelOptions(
    $destinationId: ID!
    $fechaIda: String!
    $fechaVuelta: String!
    $pasajeros: Int!
  ) {
    travelOptions(
      destinationId: $destinationId
      fechaIda: $fechaIda
      fechaVuelta: $fechaVuelta
      pasajeros: $pasajeros
    ) {
      fechaIda
      fechaVuelta
      pasajeros
      vuelos {
        id
        aerolinea
        salida
        llegada
        duracion
        escalas
        precio
        fechaSalida
        fechaRegreso
        asientosDisponibles
        disponible
      }
      hoteles {
        id
        nombre
        categoria
        estrellas
        precio
        nota
        noches
        fechaCheckIn
        fechaCheckOut
        habitacionesDisponibles
        disponible
      }
    }
  }
`;
