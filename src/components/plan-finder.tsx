"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Bike,
  CarFront,
  Check,
  Truck,
  TruckElectric,
  WandSparkles,
} from "lucide-react";
import { company, plans, whatsappUrl } from "@/lib/config";

const choices = [
  { id: "moto", label: "Moto", icon: Bike },
  { id: "carro", label: "Carro", icon: CarFront },
  { id: "caminhao", label: "Caminhão", icon: Truck },
  { id: "frota", label: "Frota empresarial", icon: TruckElectric },
];

export function PlanFinder() {
  const [selected, setSelected] = useState("moto");
  const plan = plans.find((plan) => plan.id === selected);
  return (
    <div className="plan-finder reveal">
      <div className="finder-top">
        <div className="finder-title">
          <WandSparkles size={24} strokeWidth={1.4} />
          <h3>
            Encontre seu
            <br />
            plano ideal
          </h3>
        </div>
        <div
          className="vehicle-choices"
          role="group"
          aria-label="Selecione seu veículo"
        >
          {choices.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={selected === id ? "selected" : ""}
              aria-pressed={selected === id}
              onClick={() => setSelected(id)}
            >
              <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="finder-result">
        <div role="status" aria-live="polite" aria-atomic="true">
          <span>{plan ? plan.name : "Sua operação, sua solução."}</span>
          <strong>
            {plan ? (
              <>
                R$ {plan.price}
                <small>/mês</small>
              </>
            ) : (
              "Proposta personalizada"
            )}
          </strong>
          <p>
            {plan ? (
              <>
                <Check size={15} />
                Instalação gratuita incluída
              </>
            ) : (
              "Converse com a equipe sobre sua frota empresarial."
            )}
          </p>
        </div>
        <a
          className="button button-gold"
          href={whatsappUrl(plan ? plan.message : company.fleetMessage)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {plan ? "Solicitar instalação" : "Solicitar proposta"}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
