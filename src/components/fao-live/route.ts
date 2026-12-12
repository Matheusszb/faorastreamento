export const vehicles = ["Moto", "Carro", "Caminhão"] as const;
export type Vehicle = (typeof vehicles)[number];
export type Mode = "moving" | "paused" | "locked";

// One SVG unit represents one simulated metre. The road out of each
// junction names both the line on the map and the entry in the trip log.
const junctions = [
  { x: 42, y: 178, road: "Av. Rio Branco" },
  { x: 116, y: 154, road: "Rua das Flores" },
  { x: 103, y: 114, road: "Av. Brasil" },
  { x: 221, y: 76, road: "Rua São João" },
  { x: 246, y: 153, road: "Av. da Glória" },
  { x: 181, y: 174, road: "Rua Central" },
  { x: 191, y: 205, road: "Rua dos Ipês" },
  { x: 63, y: 246, road: "Av. das Palmeiras" },
];

let length = 0;
const legs = junctions.map((from, index) => {
  const to = junctions[(index + 1) % junctions.length];
  const start = length;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  length += Math.hypot(dx, dy);
  return { ...from, dx, dy, start, end: length };
});

export const lap = length;
const circuit = junctions.map(({ x, y }) => x + "," + y).join(" ");
// Repeat the circuit so the illuminated trail crosses the start seamlessly.
export const route = [
  "M" + circuit,
  circuit,
  junctions[0].x + "," + junctions[0].y,
].join(" ");
export const trail = 175;

export function locate(distance: number) {
  const offset = distance % lap;
  const leg = legs.find(({ end }) => offset < end) ?? legs[0];
  const progress = (offset - leg.start) / (leg.end - leg.start);
  return {
    x: leg.x + progress * leg.dx,
    y: leg.y + progress * leg.dy,
    road: leg.road,
    offset,
  };
}

export function clock(date: Date) {
  return date.toTimeString().slice(0, 8);
}

export type Entry = {
  time: string;
  road: string;
  event: string;
  speed: number;
};

export type Trip = {
  vehicle: Vehicle;
  mode: Mode;
  distance: number;
  seconds: number;
  entries: Entry[];
  updated: string;
};

export const starts = { Moto: 177, Carro: 260, Caminhão: 86 };
const cruising = { Moto: 42, Carro: 50, Caminhão: 33 };

export function createTrip(vehicle: Vehicle): Trip {
  return {
    vehicle,
    mode: "moving",
    distance: starts[vehicle],
    seconds: 0,
    entries: [],
    updated: "--:--:--",
  };
}

export function speed(trip: Trip) {
  if (trip.mode !== "moving") return 0;
  return Math.round(
    cruising[trip.vehicle] +
      9 * Math.sin(trip.seconds * 0.68) +
      4 * Math.sin(trip.seconds * 1.5),
  );
}

export function record(trip: Trip, event: string) {
  trip.updated = clock(new Date());
  const entry = {
    event,
    road: locate(trip.distance).road,
    speed: speed(trip),
    time: trip.updated,
  };
  trip.entries = [entry, ...trip.entries.slice(0, 19)];
}

// The map opens partway into a simulated journey. Include the junctions
// already visible in the gold trail when the visitor opens the log.
export function startRecording(trip: Trip) {
  if (trip.entries.length) return;
  const now = Date.now();
  const velocity = cruising[trip.vehicle];
  trip.entries = legs
    .map(({ road, start }) => ({
      road,
      metresAgo: (trip.distance - start + lap) % lap,
    }))
    .filter(({ metresAgo }) => metresAgo <= trail)
    .sort((a, b) => a.metresAgo - b.metresAgo)
    .map(({ road, metresAgo }) => ({
      road,
      speed: velocity,
      event: "Posição registrada",
      time: clock(new Date(now - (metresAgo * 3600) / velocity)),
    }));
  record(trip, "GPS conectado");
}

export function advance(trip: Trip, delta: number) {
  const previous = locate(trip.distance);
  trip.seconds += delta;
  trip.distance += (delta * speed(trip)) / 3.6;
  if (locate(trip.distance).road !== previous.road)
    record(trip, "Posição registrada");
}
