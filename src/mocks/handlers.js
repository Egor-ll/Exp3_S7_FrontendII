import { graphql, http, HttpResponse } from "msw";
import { destinos } from "../data/destinos.js";
import { appBaseUrl } from "../utils/appConfig.js";

const opciones = {
  santiago: {
    vuelos: [
      {
        id: "s1",
        aerolinea: "LATAM Airlines",
        salida: "08:25",
        llegada: "11:10",
        duracion: "2 h 45 min",
        escalas: "Directo",
        precio: 84990,
      },
      {
        id: "s2",
        aerolinea: "Sky Airline",
        salida: "14:40",
        llegada: "17:35",
        duracion: "2 h 55 min",
        escalas: "Directo",
        precio: 72990,
      },
    ],
    hoteles: [
      {
        id: "sh1",
        nombre: "Hotel Magnolia",
        categoria: "Boutique · Lastarria",
        estrellas: 5,
        precio: 112000,
        nota: "9,4",
        noches: 1,
      },
      {
        id: "sh2",
        nombre: "Casa Bueras",
        categoria: "Diseño · Barrio Lastarria",
        estrellas: 4,
        precio: 86500,
        nota: "9,1",
        noches: 1,
      },
    ],
  },
  "buenos-aires": {
    vuelos: [
      {
        id: "ba1",
        aerolinea: "JetSMART",
        salida: "07:15",
        llegada: "09:25",
        duracion: "2 h 10 min",
        escalas: "Directo",
        precio: 65990,
      },
      {
        id: "ba2",
        aerolinea: "LATAM Airlines",
        salida: "18:30",
        llegada: "20:40",
        duracion: "2 h 10 min",
        escalas: "Directo",
        precio: 91990,
      },
    ],
    hoteles: [
      {
        id: "bah1",
        nombre: "Palo Santo Hotel",
        categoria: "Eco boutique · Palermo",
        estrellas: 4,
        precio: 97900,
        nota: "9,3",
        noches: 1,
      },
      {
        id: "bah2",
        nombre: "CasaSur Bellini",
        categoria: "Hotel · Palermo",
        estrellas: 5,
        precio: 124000,
        nota: "9,0",
        noches: 1,
      },
    ],
  },
  rio: {
    vuelos: [
      {
        id: "r1",
        aerolinea: "LATAM Airlines",
        salida: "06:50",
        llegada: "11:15",
        duracion: "4 h 25 min",
        escalas: "Directo",
        precio: 189990,
      },
      {
        id: "r2",
        aerolinea: "GOL Linhas Aéreas",
        salida: "13:10",
        llegada: "17:30",
        duracion: "4 h 20 min",
        escalas: "Directo",
        precio: 172990,
      },
    ],
    hoteles: [
      {
        id: "rh1",
        nombre: "Arena Ipanema Hotel",
        categoria: "Frente al mar · Ipanema",
        estrellas: 4,
        precio: 148000,
        nota: "9,2",
        noches: 1,
      },
      {
        id: "rh2",
        nombre: "Yoo2 Rio",
        categoria: "Diseño · Botafogo",
        estrellas: 5,
        precio: 169000,
        nota: "9,0",
        noches: 1,
      },
    ],
  },
  cusco: {
    vuelos: [
      {
        id: "c1",
        aerolinea: "LATAM Airlines",
        salida: "09:00",
        llegada: "12:15",
        duracion: "3 h 15 min",
        escalas: "1 escala",
        precio: 164990,
      },
    ],
    hoteles: [
      {
        id: "ch1",
        nombre: "Tambo del Arriero",
        categoria: "Colonial · Centro histórico",
        estrellas: 4,
        precio: 68900,
        nota: "9,4",
        noches: 1,
      },
    ],
  },
  cartagena: {
    vuelos: [
      {
        id: "ct1",
        aerolinea: "Avianca",
        salida: "06:30",
        llegada: "13:20",
        duracion: "6 h 50 min",
        escalas: "1 escala",
        precio: 249990,
      },
    ],
    hoteles: [
      {
        id: "cth1",
        nombre: "Casa San Agustín",
        categoria: "Boutique · Ciudad amurallada",
        estrellas: 5,
        precio: 239000,
        nota: "9,7",
        noches: 1,
      },
    ],
  },
  madrid: {
    vuelos: [
      {
        id: "m1",
        aerolinea: "Iberia",
        salida: "22:45",
        llegada: "15:10 +1",
        duracion: "12 h 25 min",
        escalas: "Directo",
        precio: 679990,
      },
    ],
    hoteles: [
      {
        id: "mh1",
        nombre: "Only YOU Boutique",
        categoria: "Boutique · Chueca",
        estrellas: 4,
        precio: 189000,
        nota: "9,3",
        noches: 1,
      },
    ],
  },
  lisboa: {
    vuelos: [
      {
        id: "l1",
        aerolinea: "TAP Air Portugal",
        salida: "23:10",
        llegada: "16:20 +1",
        duracion: "13 h 10 min",
        escalas: "1 escala",
        precio: 719990,
      },
    ],
    hoteles: [
      {
        id: "lh1",
        nombre: "Memmo Alfama",
        categoria: "Boutique · Alfama",
        estrellas: 4,
        precio: 173000,
        nota: "9,2",
        noches: 1,
      },
    ],
  },
  roma: {
    vuelos: [
      {
        id: "ro1",
        aerolinea: "ITA Airways",
        salida: "21:30",
        llegada: "16:05 +1",
        duracion: "14 h 35 min",
        escalas: "1 escala",
        precio: 759990,
      },
    ],
    hoteles: [
      {
        id: "roh1",
        nombre: "Nerva Boutique Hotel",
        categoria: "Boutique · Monti",
        estrellas: 4,
        precio: 205000,
        nota: "9,5",
        noches: 1,
      },
    ],
  },
};

// REST mock: destinos y actividades.
export const handlers = [
  http.get(
    new URL(`${appBaseUrl}api/destinos`, location.origin).href,
    ({ request }) => {
      const url = new URL(request.url);
      const region = url.searchParams.get("region");
      return HttpResponse.json(
        destinos.filter(
          (d) => !region || region === "Todos" || d.region === region,
        ),
      );
    },
  ),
  // GraphQL mock: opciones de viaje y disponibilidad por fecha.
  graphql.query("GetTravelOptions", ({ variables }) => {
    const result = opciones[variables.destinationId];
    const salida = new Date(variables.fechaIda + "T12:00:00");
    const regreso = new Date(variables.fechaVuelta + "T12:00:00");
    const noches = Math.max(1, Math.round((regreso - salida) / 86400000));
    const vuelos = (result?.vuelos ?? []).map((vuelo, index) => ({
      ...vuelo,
      fechaSalida: variables.fechaIda,
      fechaRegreso: variables.fechaVuelta,
      asientosDisponibles: index === 0 ? 6 : 3,
      disponible: true,
    }));
    const hoteles = (result?.hoteles ?? []).map((hotel, index) => ({
      ...hotel,
      fechaCheckIn: variables.fechaIda,
      fechaCheckOut: variables.fechaVuelta,
      habitacionesDisponibles: index === 0 ? 4 : 2,
      noches,
      disponible: true,
    }));
    return HttpResponse.json({
      data: {
        travelOptions: {
          vuelos,
          hoteles,
          fechaIda: variables.fechaIda,
          fechaVuelta: variables.fechaVuelta,
          pasajeros: variables.pasajeros,
        },
      },
    });
  }),
];
