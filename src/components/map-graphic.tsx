import { useId } from "react";

export function MapGraphic({
  paused = false,
  compact = false,
}: {
  paused?: boolean;
  compact?: boolean;
}) {
  const patternId = `map-blocks-${useId().replace(/:/g, "")}`;
  return (
    <div
      className={`map-graphic${paused ? " is-paused" : ""}${compact ? " compact-map" : ""}`}
    >
      <svg
        viewBox="0 0 800 360"
        fill="none"
        role="img"
        aria-label="Mapa ilustrativo com percurso simulado e marcador de veículo"
      >
        <defs>
          <pattern
            id={patternId}
            width="105"
            height="76"
            patternTransform="rotate(-20)"
            patternUnits="userSpaceOnUse"
          >
            <rect width="105" height="76" fill="#091421" />
            <rect
              x="6"
              y="6"
              width="41"
              height="27"
              rx="2"
              fill="#101f30"
              stroke="#1c2d40"
            />
            <rect
              x="55"
              y="6"
              width="42"
              height="27"
              rx="2"
              fill="#102031"
              stroke="#1c2d40"
            />
            <rect
              x="6"
              y="41"
              width="91"
              height="27"
              rx="2"
              fill="#0d1c2c"
              stroke="#1c2d40"
            />
          </pattern>
        </defs>
        <rect width="800" height="360" fill={`url(#${patternId})`} />
        <path
          d="M580 -40C500 70 655 80 590 170S520 270 560 400"
          stroke="#0b2940"
          strokeWidth="49"
        />
        <g stroke="#2a3b4c" strokeWidth="5">
          <path d="M-20 90L250 155L380 100L500 130L840 5" />
          <path d="M120 -20L205 90L250 155L310 380" />
          <path d="M365 -20L380 100L425 225L405 390" />
          <path d="M-20 310L245 260L425 225L680 250L840 205" />
          <path d="M-20 220L140 170L310 175L460 65L760 -20" />
          <path d="M690 -10L680 95L750 190L690 380" />
        </g>
        <g stroke="#172b3c" strokeWidth="2">
          <path d="M35 0L160 360M75 -30L200 330M440 0L540 360M5 50L800 305M0 140L800 395M300 -20L790 160M625 -20L800 190" />
        </g>
        <g
          fill="#617488"
          fontFamily="Arial,sans-serif"
          fontSize="10"
          letterSpacing="1"
        >
          <text x="100" y="100" transform="rotate(14 100 100)">
            VIA NORTE
          </text>
          <text x="320" y="278" transform="rotate(-10 320 278)">
            AV. PRINCIPAL
          </text>
          <text x="625" y="322">
            SETOR SUL
          </text>
        </g>
        <path
          d="M-20 235L100 205Q128 197 145 218L185 268Q200 282 225 274L460 210Q483 204 510 205L570 202Q597 199 615 179L680 108L820 45"
          stroke="#d4af37"
          strokeOpacity=".12"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d="M-20 235L100 205Q128 197 145 218L185 268Q200 282 225 274L460 210Q483 204 510 205L570 202Q597 199 615 179L680 108L820 45"
          stroke="#e9c553"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <g className="map-marker">
          <circle r="35" fill="#d4af3712" stroke="#d4af3730" />
          <circle
            className="map-pulse"
            r="25"
            stroke="#e9c553"
            strokeOpacity=".5"
          />
          <circle r="18" fill="#12273a" stroke="#e9c553" strokeWidth="2" />
          <path
            d="M-9 3v-6l3-5h12l3 5v6M-9-2H9M-7 3v3m14-3v3M-6 1h2m8 0h2"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
