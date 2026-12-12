"use client";

import Image from "next/image";
import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import {
  BatteryFull,
  Check,
  CirclePause,
  CirclePlay,
  History,
  KeyRound,
  LockKeyhole,
  LockKeyholeOpen,
  MapPinCheck,
  Navigation,
  Satellite,
  ShieldCheck,
  Signal,
  Wifi,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { vehicles, type Entry } from "./route";
import { icons, StreetMap } from "./street-map";
import { useSimulation } from "./use-simulation";
import styles from "./live.module.css";

const messages = [
  { icon: Satellite, text: "GPS conectado" },
  { icon: KeyRound, text: "Ignição ligada" },
  { icon: Navigation, text: "Veículo em movimento" },
  { icon: MapPinCheck, text: "Localização atualizada" },
  { icon: ShieldCheck, text: "Monitoramento ativo" },
];

function Notification({
  locked,
  moving,
  animate,
}: {
  locked: boolean;
  moving: boolean;
  animate: boolean;
}) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!animate || !moving) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % messages.length),
      4400,
    );
    return () => clearInterval(timer);
  }, [animate, moving]);
  const { icon: Icon, text } = locked
    ? { icon: LockKeyhole, text: "Bloqueio realizado na simulação" }
    : moving
      ? messages[index]
      : { icon: CirclePause, text: "Veículo parado" };

  return (
    <div className={styles.notification} aria-hidden="true">
      <AnimatePresence initial={false} mode="wait">
        <m.div
          key={text}
          initial={{ opacity: 0, y: 9 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: animate ? 0.32 : 0, ease: "easeOut" }}
        >
          <Icon aria-hidden="true" />
          <span>{text}</span>
          <i className={locked ? styles.amber : ""} />
        </m.div>
      </AnimatePresence>
    </div>
  );
}

function TripHistory({
  entries,
  close,
  id,
  animate,
}: {
  entries: Entry[];
  close: () => void;
  id: string;
  animate: boolean;
}) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    list.current?.focus({ preventScroll: true });
  }, []);
  return (
    <m.div
      id={id}
      className={styles.history}
      role="region"
      aria-label="Histórico do trajeto"
      initial={{ y: "12%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: animate ? 0.25 : 0 }}
    >
      <div>
        <strong>Histórico do trajeto</strong>
        <button type="button" aria-label="Fechar histórico" onClick={close}>
          <X size={18} />
        </button>
      </div>
      <ol ref={list} tabIndex={0} aria-label="Registros mais recentes">
        {entries.map(({ event, time, road, speed }, index) => (
          <li key={entries.length - index}>
            <strong>{road}</strong>
            <time>{time}</time>
            <span>{event}</span>
            <span>{speed} km/h</span>
          </li>
        ))}
      </ol>
    </m.div>
  );
}

export function Phone() {
  const {
    current,
    viewport,
    marker,
    trace,
    camera,
    follow,
    toggleFollow,
    changeMode,
    selectVehicle,
    reduced,
    frozen,
    visible,
  } = useSimulation();
  const [history, setHistory] = useState(false);
  const historyButton = useRef<HTMLButtonElement>(null);
  const historyId = useId();
  const { vehicle, mode, speed, updated, road, entries } = current;
  const locked = mode === "locked";
  const moving = mode === "moving" && !frozen;
  const status = locked
    ? "Veículo bloqueado"
    : moving
      ? "Em movimento"
      : "Veículo parado";
  const animate = visible && !reduced && !frozen;

  function closeHistory() {
    setHistory(false);
    historyButton.current?.focus({ preventScroll: true });
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <div
        className={styles.experience}
        ref={viewport}
        id="fao-live"
        role="region"
        aria-label="FAO LIVE • Demonstração interativa"
        onKeyDown={(event) => {
          if (event.key === "Escape" && history) closeHistory();
        }}
      >
        <div className={styles.radar} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <Notification locked={locked} moving={moving} animate={animate} />
        <div className={styles.floating}>
          <div className={styles.phone}>
            <div className={styles.side} aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className={styles.bezel}>
              <div className={styles.screen}>
                <div className={styles.system} aria-hidden="true">
                  <span>{updated.slice(0, 5)}</span>
                  <i />
                  <span>
                    <Signal />
                    <Wifi />
                    <BatteryFull />
                  </span>
                </div>
                <div className={styles.brand}>
                  <Image
                    src="/images/logo-fao.webp"
                    alt="FAO Rastreamento"
                    width={700}
                    height={309}
                    sizes="(max-width: 600px) 145px, 190px"
                  />
                  <strong>LIVE</strong>
                  <span>
                    <i />
                    GPS conectado
                  </span>
                </div>
                <div
                  className={styles.switcher}
                  role="group"
                  aria-label="Veículo da demonstração"
                >
                  {vehicles.map((name) => {
                    const Icon = icons[name];
                    return (
                      <button
                        type="button"
                        key={name}
                        aria-label={name + " no FAO Live"}
                        aria-pressed={name === vehicle}
                        onClick={() => selectVehicle(name)}
                      >
                        <Icon aria-hidden="true" />
                        {name}
                      </button>
                    );
                  })}
                </div>
                <div className={styles.content}>
                  <div
                    className={styles.dashboard}
                    hidden={history}
                    inert={history}
                  >
                    <StreetMap
                      camera={camera}
                      marker={marker}
                      trace={trace}
                      vehicle={vehicle}
                      road={road}
                      follow={follow}
                      toggleFollow={toggleFollow}
                    />
                    <div className={styles.telemetry}>
                      <div className={styles.metrics}>
                        <span>
                          <strong>{moving ? speed : 0}</strong> km/h
                        </span>
                        <span role="status">
                          <i className={moving ? "" : styles.amber} />
                          {status}
                        </span>
                      </div>
                      <div className={styles.meta}>
                        <span>
                          <ShieldCheck aria-hidden="true" />
                          Monitoramento ativo
                        </span>
                        <span>
                          Atualizado às <time>{updated}</time>
                        </span>
                      </div>
                      <span className="sr-only">
                        Localização atual • {road}
                      </span>
                    </div>
                  </div>
                  {history && (
                    <TripHistory
                      entries={entries}
                      close={closeHistory}
                      id={historyId}
                      animate={animate}
                    />
                  )}
                </div>
                <div className={styles.actions}>
                  <button
                    type="button"
                    aria-label={
                      (locked ? "Desbloquear " : "Bloquear ") +
                      vehicle.toLowerCase() +
                      " na simulação"
                    }
                    className={locked ? styles.unlock : ""}
                    onClick={() => {
                      setHistory(false);
                      changeMode(locked ? "moving" : "locked");
                    }}
                  >
                    {locked ? <LockKeyholeOpen /> : <LockKeyhole />}
                    {locked ? "Desbloquear" : "Bloquear"}
                  </button>
                  <button
                    type="button"
                    disabled={locked || frozen}
                    title={
                      frozen
                        ? "Retome as animações do site para continuar"
                        : undefined
                    }
                    aria-label={
                      moving ? "Pausar movimento" : "Retomar movimento"
                    }
                    onClick={() => {
                      setHistory(false);
                      changeMode(moving ? "paused" : "moving");
                    }}
                  >
                    {moving ? <CirclePause /> : <CirclePlay />}
                    {moving ? "Pausar" : "Retomar"}
                  </button>
                  <button
                    ref={historyButton}
                    type="button"
                    aria-expanded={history}
                    aria-controls={history ? historyId : undefined}
                    onClick={() => setHistory((value) => !value)}
                  >
                    {history ? <Check /> : <History />}
                    {history ? "Voltar" : "Histórico"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <span className={styles.caption}>Demonstração interativa</span>
      </div>
    </LazyMotion>
  );
}
