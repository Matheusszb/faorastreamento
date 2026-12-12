import { useCallback, useEffect, useRef, useState } from "react";
import {
  advance,
  clock,
  createTrip,
  lap,
  locate,
  record,
  speed,
  startRecording,
  trail,
  type Mode,
  type Trip,
  type Vehicle,
} from "./route";

function snapshot(trip: Trip) {
  return { ...trip, speed: speed(trip), road: locate(trip.distance).road };
}

export function useSimulation() {
  const viewport = useRef<HTMLDivElement>(null);
  const camera = useRef<SVGGElement>(null);
  const marker = useRef<SVGGElement>(null);
  const trace = useRef<SVGPathElement>(null);
  const fleet = useRef<Record<Vehicle, Trip>>({
    Moto: createTrip("Moto"),
    Carro: createTrip("Carro"),
    Caminhão: createTrip("Caminhão"),
  });
  const [current, setCurrent] = useState(() => snapshot(createTrip("Moto")));
  const [follow, setFollow] = useState(false);
  const toggleFollow = useCallback(() => setFollow((value) => !value), []);
  const [visible, setVisible] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const { mode, vehicle } = current;
  const zoom = useRef(0);

  useEffect(() => {
    const node = viewport.current!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let inView = false;
    function checkVisibility() {
      setVisible(inView && !document.hidden);
      setFrozen(root.classList.contains("motion-paused"));
    }
    function checkPreference() {
      setReduced(preference.matches);
      if (preference.matches) {
        for (const trip of Object.values(fleet.current)) {
          if (trip.mode === "moving") trip.mode = "paused";
        }
      }
      setCurrent((previous) => snapshot(fleet.current[previous.vehicle]));
    }
    const observer = new IntersectionObserver((entries) => {
      // Early anchor navigation can queue both the initial and scrolled
      // position before the browser delivers its first callback.
      inView = entries[entries.length - 1].isIntersecting;
      checkVisibility();
    });
    const changes = new MutationObserver(checkVisibility);
    changes.observe(root, { attributes: true, attributeFilter: ["class"] });
    observer.observe(node);
    document.addEventListener("visibilitychange", checkVisibility);
    preference.addEventListener("change", checkPreference);
    checkPreference();
    return () => {
      observer.disconnect();
      changes.disconnect();
      document.removeEventListener("visibilitychange", checkVisibility);
      preference.removeEventListener("change", checkPreference);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const trip = fleet.current[vehicle];
    startRecording(trip);
    let frame = 0;
    let last = 0;
    let reported = -Infinity;
    const target = follow ? 1 : 0;
    const minFrame = matchMedia("(pointer: coarse)").matches ? 30 : 15;

    function render(now: number) {
      if (last && now - last < minFrame) {
        frame = requestAnimationFrame(render);
        return;
      }
      const delta = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const moving = !frozen && trip.mode === "moving";
      if (moving && delta) advance(trip, delta);

      // Update only three SVG attributes per frame. React handles the slower
      // instrument readouts and explicit state changes, never the animation.
      const { x, y, offset } = locate(trip.distance);
      if (reduced || frozen || Math.abs(target - zoom.current) < 0.001)
        zoom.current = target;
      else
        zoom.current += (target - zoom.current) * (1 - Math.exp(-delta * 13));
      const z = zoom.current;
      const scale = 1 + z * 0.23;
      const tx = (160 - x * 1.23) * z;
      const ty = (139 - y * 1.23) * z;
      if (z)
        camera.current?.setAttribute(
          "transform",
          "translate(" + tx + " " + ty + ") scale(" + scale + ")",
        );
      else if (camera.current?.hasAttribute("transform"))
        camera.current.removeAttribute("transform");
      marker.current?.setAttribute(
        "transform",
        "translate(" + x + " " + y + ")",
      );
      trace.current?.setAttribute(
        "stroke-dashoffset",
        String(trail - lap - offset),
      );

      if (now - reported >= 500) {
        if (moving) trip.updated = clock(new Date());
        setCurrent(snapshot(trip));
        reported = now;
      }
      if (moving || zoom.current !== target)
        frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [visible, vehicle, mode, follow, reduced, frozen]);

  function changeMode(next: Mode) {
    const trip = fleet.current[vehicle];
    startRecording(trip);
    const previous = trip.mode;
    trip.mode = next;
    record(
      trip,
      next === "locked"
        ? "Veículo bloqueado"
        : next === "paused"
          ? "Movimento pausado"
          : previous === "locked"
            ? "Veículo desbloqueado"
            : "Movimento retomado",
    );
    setCurrent(snapshot(trip));
  }

  function selectVehicle(next: Vehicle) {
    const trip = fleet.current[next];
    startRecording(trip);
    setCurrent(snapshot(trip));
  }

  return {
    viewport,
    camera,
    marker,
    trace,
    current,
    follow,
    toggleFollow,
    frozen,
    reduced,
    visible,
    changeMode,
    selectVehicle,
  };
}
