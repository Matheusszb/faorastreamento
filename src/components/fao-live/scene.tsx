import Image from "next/image";
import { Phone } from "./phone";
import styles from "./live.module.css";

const connections = [
  { x: 205, y: 87, arc: "Q432 -72 765 76", down: "Q108 346 375 535" },
  { x: 284, y: 250, arc: "Q436 -34 765 76", down: "Q240 430 375 535" },
  { x: 566, y: 164, arc: "Q628 58 765 76", down: "Q673 410 375 535" },
  { x: 543, y: 288, arc: "Q601 102 765 76", down: "Q486 440 375 535" },
];

export function LiveScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.vehicles}>
        <Image
          src="/images/vehicles.webp"
          width={1536}
          height={1024}
          alt="Caminhão, caminhonete, carro e motocicleta em uma composição automotiva com luz dourada"
          preload
          fetchPriority="high"
          sizes="(max-width: 700px) 100vw, (max-width: 1536px) 50vw, 750px"
        />
        <svg viewBox="0 0 750 500" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="fao-signal">
              <stop offset="0" stopColor="white" />
              <stop offset=".15" stopColor="#fff8c1" />
              <stop offset=".22" stopColor="#ffbd37" />
              <stop offset=".52" stopColor="#ff9900" stopOpacity=".28" />
              <stop offset="1" stopColor="#ff9200" stopOpacity="0" />
            </radialGradient>
          </defs>
          {connections.map(({ x, y, arc, down }) => (
            <g key={x}>
              <path className={styles.arc} d={"M" + x + " " + y + arc} />
              <path className={styles.down} d={"M" + x + " " + y + down} />
              <path
                className={styles.diagonal}
                d={"M" + x + " " + y + " Q670 10 784 -110"}
              />
              <circle cx={x} cy={y} r="19" fill="url(#fao-signal)" />
              <circle cx={x} cy={y} r="3" fill="#fffdea" />
            </g>
          ))}
        </svg>
      </div>
      <Phone />
    </div>
  );
}
