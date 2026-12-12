"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Activity,
  Check,
  ChevronRight,
  Clock3,
  Fuel,
  Gauge,
  LockKeyhole,
  MapPin,
  Pause,
  Play,
  Radio,
  ShieldCheck,
  UnlockKeyhole,
  UserRound,
} from "lucide-react";
import { MapGraphic } from "./map-graphic";
import { SectionHeading } from "./ui";

const features = [
  { title: "Rastreamento em tempo real", icon: MapPin },
  { title: "Bloqueio e desbloqueio remoto", icon: LockKeyhole },
  { title: "Monitoramento 24 horas", icon: Clock3 },
  { title: "Telemetria avançada", icon: Activity },
  { title: "Monitoramento de velocidade", icon: Gauge },
  { title: "Consumo de combustível", icon: Fuel },
  { title: "Identificação de motorista", icon: UserRound },
];

function Chart({ fuel = false }: { fuel?: boolean }) {
  return (
    <svg
      className="demo-chart"
      viewBox="0 0 560 125"
      role="img"
      aria-label={
        fuel
          ? "Gráfico ilustrativo de consumo: variação entre 8 e 12 quilômetros por litro"
          : "Gráfico ilustrativo de velocidade: variação entre 35 e 60 quilômetros por hora"
      }
    >
      <g stroke="#a7b2c31a">
        <path d="M25 15H545M25 45H545M25 75H545M25 105H545" />
      </g>
      <path
        d={
          fuel
            ? "M25 80L75 65L125 78L175 48L225 62L275 45L325 52L375 28L425 45L475 22L535 30"
            : "M25 95L75 88L125 68L175 78L225 43L275 52L325 25L375 48L425 39L475 58L535 43"
        }
        fill="none"
        stroke="#d4af37"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <g fill="#8797ab" fontSize="10" fontFamily="Arial">
        <text x="25" y="123">
          09:00
        </text>
        <text x="175" y="123">
          09:15
        </text>
        <text x="355" y="123">
          09:30
        </text>
        <text x="508" y="123">
          09:45
        </text>
      </g>
    </svg>
  );
}

export function LiveDemo() {
  const [selected, setSelected] = useState(0);
  const [locked, setLocked] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(48);
  const sectionRef = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let visible = false;
    let tick = 0;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    const interval = setInterval(() => {
      if (!paused && visible && !document.hidden && !media.matches) {
        tick++;
        setSpeed([48, 49, 47, 50, 48, 46][tick % 6]);
      }
    }, 2500);
    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
  }, [paused]);

  function navigateTab(event: React.KeyboardEvent, index: number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = (index + 1) % features.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (index + features.length - 1) % features.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = features.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="tecnologia" className="section live-section" ref={sectionRef}>
      <div className="container">
        <SectionHeading label="FAO Live · Simulação interativa">
          Tecnologia que coloca
          <br className="desktop-break" /> você no <span>controle.</span>
        </SectionHeading>
        <div className="live-layout">
          <div
            className="feature-tabs"
            role="tablist"
            aria-label="Recursos da demonstração"
            aria-orientation="vertical"
          >
            {features.map(({ title, icon: Icon }, index) => (
              <button
                key={title}
                ref={(el) => {
                  tabs.current[index] = el;
                }}
                role="tab"
                id={`feature-${index}`}
                aria-selected={selected === index}
                aria-controls="live-panel"
                tabIndex={selected === index ? 0 : -1}
                onKeyDown={(event) => navigateTab(event, index)}
                onClick={() => setSelected(index)}
                className={selected === index ? "selected" : ""}
              >
                <span className="tab-number">0{index + 1}</span>
                <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                <span>{title}</span>
                <ChevronRight
                  className="tab-chevron"
                  size={15}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
          <div>
            <div
              className="live-panel"
              id="live-panel"
              role="tabpanel"
              aria-labelledby={`feature-${selected}`}
              tabIndex={0}
            >
              <div className="panel-top">
                <strong>
                  <span>{"//"}</span> FAO <em>LIVE</em>
                </strong>
                <span className="demo-label">
                  <i />
                  Demonstração
                </span>
                <button
                  className="icon-button"
                  aria-label={
                    paused ? "Retomar demonstração" : "Pausar demonstração"
                  }
                  onClick={() => setPaused(!paused)}
                >
                  {paused ? <Play size={16} /> : <Pause size={16} />}
                </button>
              </div>
              <div className="demo-content" key={selected}>
                {selected === 0 && (
                  <>
                    <div className="map-status">
                      <span className="status-dot" />
                      Veículo em movimento
                    </div>
                    <MapGraphic paused={paused} />
                  </>
                )}
                {selected === 1 && (
                  <div className={`lock-demo${locked ? " locked" : ""}`}>
                    <span className="lock-indicator">
                      {locked ? (
                        <LockKeyhole size={18} />
                      ) : (
                        <UnlockKeyhole size={18} />
                      )}
                      {locked
                        ? "Bloqueio simulado ativo"
                        : "Veículo desbloqueado na simulação"}
                    </span>
                    <Image
                      src="/images/carro.webp"
                      width={1000}
                      height={667}
                      alt="Carro ilustrativo para simular bloqueio remoto"
                      sizes="(max-width: 700px) 80vw, 500px"
                    />
                    <button
                      className="button button-gold"
                      onClick={() => setLocked(!locked)}
                    >
                      {locked ? (
                        <UnlockKeyhole size={17} />
                      ) : (
                        <LockKeyhole size={17} />
                      )}
                      {locked ? "Simular desbloqueio" : "Simular bloqueio"}
                    </button>
                    <p role="status">
                      {locked
                        ? "Simulação concluída. Nenhum veículo real foi bloqueado."
                        : "Experimente o controle remoto em um ambiente demonstrativo."}
                    </p>
                  </div>
                )}
                {selected === 2 && (
                  <div className="monitor-demo">
                    <MapGraphic paused={paused} />
                    <div className="monitor-overlay">
                      <Radio size={25} />
                      <h3>Monitoramento ativo</h3>
                      <p>Uma visão contínua do seu veículo.</p>
                      <div>
                        <span>
                          <Check size={14} />
                          Sinal GPS recebido
                        </span>
                        <span>
                          <Check size={14} />
                          Localização atualizada
                        </span>
                        <span>
                          <Check size={14} />
                          Percurso registrado
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                {(selected === 3 || selected === 4) && (
                  <div className="telemetry-demo">
                    <div className="telemetry-top">
                      <div className="speed-gauge">
                        <Gauge size={34} strokeWidth={1.2} />
                        <strong>
                          {speed}
                          <small>km/h</small>
                        </strong>
                        <span>Velocidade simulada</span>
                      </div>
                      <div className="telemetry-summary">
                        <span>
                          <Activity size={17} />
                          {selected === 3
                            ? "Telemetria avançada"
                            : "Acompanhamento de velocidade"}
                        </span>
                        <h3>
                          {selected === 3
                            ? "Informação para decidir melhor."
                            : "Cada trajeto, mais visível."}
                        </h3>
                        <p>
                          {selected === 3
                            ? "Velocidade, consumo e motorista em uma só visão."
                            : "Observe a variação de velocidade ao longo do percurso ilustrativo."}
                        </p>
                      </div>
                    </div>
                    <Chart />
                    <div className="small-metrics">
                      <span>
                        Média ilustrativa <strong>45 km/h</strong>
                      </span>
                      <span>
                        Consumo ilustrativo <strong>10,8 km/l</strong>
                      </span>
                      <span>
                        Motorista <strong>Condutor demo</strong>
                      </span>
                    </div>
                  </div>
                )}
                {selected === 5 && (
                  <div className="fuel-demo">
                    <div className="fuel-heading">
                      <Fuel size={36} strokeWidth={1.3} />
                      <div>
                        <span>Consumo médio ilustrativo</span>
                        <strong>
                          10,8 <small>km/l</small>
                        </strong>
                      </div>
                    </div>
                    <Chart fuel />
                    <div className="small-metrics">
                      <span>
                        Percurso simulado<strong>54 km</strong>
                      </span>
                      <span>
                        Combustível estimado<strong>5 litros</strong>
                      </span>
                    </div>
                    <p>Dados fictícios para demonstrar a leitura do consumo.</p>
                  </div>
                )}
                {selected === 6 && (
                  <div className="driver-demo">
                    <div className="driver-avatar">
                      <UserRound size={48} strokeWidth={1.2} />
                    </div>
                    <span>Identificação ilustrativa</span>
                    <h3>Condutor de demonstração</h3>
                    <p>
                      Informações do motorista organizadas
                      <br />
                      para acompanhar sua operação.
                    </p>
                    <div className="driver-info">
                      <span>
                        Veículo<strong>FAO Demo 01</strong>
                      </span>
                      <span>
                        Status
                        <strong>
                          <i className="status-dot" />
                          Identificado
                        </strong>
                      </span>
                    </div>
                  </div>
                )}
              </div>
              <div className="panel-bottom">
                <span>
                  <Gauge size={18} />
                  <strong>
                    {selected === 1 && locked ? "0" : speed} <small>km/h</small>
                  </strong>
                </span>
                <span>
                  <Radio size={18} />
                  GPS conectado
                </span>
                <span>
                  <ShieldCheck size={18} />
                  Monitoramento ativo
                </span>
              </div>
            </div>
            <p className="simulation-note">
              Dados fictícios. Demonstração sem conexão com veículos reais.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
