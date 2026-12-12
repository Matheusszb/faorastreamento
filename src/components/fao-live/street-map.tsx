import { memo, useId, type RefObject } from "react";
import { CarFront, Motorbike, Truck, LocateFixed, Scan } from "lucide-react";
import { lap, locate, route, starts, trail, type Vehicle } from "./route";
import styles from "./live.module.css";

export const icons = { Moto: Motorbike, Carro: CarFront, Caminhão: Truck };

const avenues =
  "M-120 34 500 -166 M-120 126 500 -74 M-120 186 500 -14 M-120 231 500 30 M-120 273 500 72 M-120 335 500 135 M-120 366 500 166 M-120 428 500 228 M-25 -26 110 390 M28 -117 192 388 M81 -137 243 363 M129 -123 298 397 M156 -124 320 380 M225 -110 385 381 M303 -102 460 385";
const river =
  "M-130 -33 C41 -46 33 28 15 64 S-12 146 17 182 S79 245 49 321 L28 400";
const crossTown =
  "M-75 68 Q-4 85 87 54 T253 39 T440 -66 M144 366 Q128 292 258 247 T425 64";

const Streets = memo(function Streets() {
  const id = useId();
  const fill = (type: string) => "url(#" + id + type + ")";
  return (
    <>
      <defs>
        <pattern
          id={id + "district"}
          patternUnits="userSpaceOnUse"
          width="76"
          height="56"
          patternTransform="rotate(-18)"
        >
          <rect width="76" height="56" fill="#101e30" />
          <path
            d="M0 0H76V56H0Z M38 0V56 M0 28H76"
            stroke="#324459"
            strokeWidth="1.6"
            fill="none"
          />
          <path
            d="M4 4h16v9H4z M4 16h15v7H4z M22 4h12v19H22z M42 4h7v19h-7z M52 4h20v10H52z M52 16h20v7H52z M4 32h7v20H4z M14 32h20v8H14z M14 43h16v9H14z M42 32h12v20H42z M57 32h15v20H57z"
            fill="#172a40"
            stroke="#203349"
            strokeWidth=".7"
          />
          <path
            d="M13 2h3m8 23h3m9 17v2m25-18h2m6 28h1"
            stroke="#d2a45c"
            opacity=".8"
            strokeWidth="1.1"
          />
        </pattern>
        <linearGradient id={id + "water"} x1="0" x2="1" y1="0" y2=".2">
          <stop stopColor="#08233b" />
          <stop offset="1" stopColor="#164069" />
        </linearGradient>
      </defs>
      <rect
        x="-180"
        y="-170"
        width="710"
        height="650"
        fill={fill("district")}
      />
      <path
        fill="#13383b"
        stroke="#21444a"
        strokeWidth="2"
        d="M249 12 298 -4 314 44 265 60Z M101 231 142 218 161 275 119 289Z M60 72 91 62 104 101 73 111Z M261 159 285 151 298 191 273 199Z"
      />
      <g fill="none">
        <path d={avenues} stroke="#091726" strokeWidth="6" />
        <path d={avenues} stroke="#3c4c5e" strokeWidth="3.1" />
        <path d={river} stroke="#0a1728" strokeWidth="48" />
        <path d={river} stroke="#183736" strokeWidth="42" />
        <path d={river} stroke="#31566b" strokeWidth="29" />
        <path d={river} stroke={fill("water")} strokeWidth="25" />
        <path d={crossTown} stroke="#0a1525" strokeWidth="11" />
        <path d={crossTown} stroke="#3f5063" strokeWidth="7" />
        <path
          d={crossTown}
          stroke="#a9a895"
          strokeDasharray="5 5"
          opacity=".5"
        />
        <path d={route} stroke="#071424" strokeWidth="9" />
        <path d={route} stroke="#465769" strokeWidth="5" />
        <path d={route} stroke="#bbc2c0" strokeDasharray="4 4" opacity=".44" />
      </g>
      <g className={styles.labels} transform="rotate(-18)">
        <text x="26" y="64">
          Av. Central
        </text>
        <text x="70" y="127">
          Av. Brasil
        </text>
        <text x="149" y="95">
          R. das Palmeiras
        </text>
        <text x="-20" y="201">
          Av. Rio Branco
        </text>
        <text x="138" y="218">
          Av. da Glória
        </text>
        <text x="65" y="278">
          R. dos Ipês
        </text>
        <text x="129" y="-206" transform="rotate(90)">
          R. São João
        </text>
      </g>
    </>
  );
});

type MapProps = {
  camera: RefObject<SVGGElement | null>;
  marker: RefObject<SVGGElement | null>;
  trace: RefObject<SVGPathElement | null>;
  vehicle: Vehicle;
  road: string;
  follow: boolean;
  toggleFollow: () => void;
};

const start = locate(starts.Moto);

export const StreetMap = memo(function StreetMap({
  camera,
  marker,
  trace,
  vehicle,
  road,
  follow,
  toggleFollow,
}: MapProps) {
  const Icon = icons[vehicle];
  const centerLabel = follow
    ? "Mostrar trajeto completo"
    : "Centralizar mapa no veículo";
  return (
    <div className={styles.map}>
      <svg
        viewBox="0 0 320 278"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={"Mapa ilustrativo do trajeto • " + vehicle}
      >
        <g ref={camera}>
          <Streets />
          <path
            ref={trace}
            className={styles.trace}
            d={route}
            strokeDasharray={trail + " " + lap * 2}
            strokeDashoffset={trail - lap - start.offset}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g
            ref={marker}
            transform={"translate(" + start.x + " " + start.y + ")"}
          >
            <circle r="27" className={styles.wave} />
            <circle
              r="27"
              className={styles.wave}
              style={{ animationDelay: "-1.25s" }}
            />
            <circle r="29" fill="#ffbd3624" stroke="#ffd06d" opacity=".7" />
            <circle r="23" className={styles.pin} />
            <Icon
              x={-14}
              y={-14}
              size={28}
              color="#ffda6b"
              strokeWidth={2.25}
            />
          </g>
        </g>
      </svg>
      {follow && <span className={styles.address}>{road}</span>}
      <button
        type="button"
        aria-label={centerLabel}
        title={centerLabel}
        aria-pressed={follow}
        onClick={toggleFollow}
      >
        {follow ? <Scan /> : <LocateFixed />}
      </button>
    </div>
  );
});
