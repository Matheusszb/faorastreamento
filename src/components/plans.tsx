import Image from "next/image";
import { ArrowUpRight, Check, Wrench } from "lucide-react";
import { plans, whatsappUrl } from "@/lib/config";
import { SectionHeading } from "./ui";
import { PlanFinder } from "./plan-finder";

export function Plans() {
  return (
    <section id="planos" className="section plans-section">
      <div className="container">
        <SectionHeading
          label="Sua proteção começa aqui"
          center
          description="Tecnologia e segurança com mensalidades acessíveis e instalação grátis."
        >
          Escolha a <span>proteção ideal</span>
          <br />
          para seu veículo.
        </SectionHeading>
        <div className="plans-grid">
          {plans.map((plan, i) => (
            <article
              className={`plan-card reveal${i === 1 ? " featured-plan" : ""}`}
              id={`plano-${plan.id}`}
              key={plan.id}
            >
              {i === 1 && <span className="plan-highlight">DESTAQUE</span>}
              <div className="plan-image">
                <Image
                  src={plan.image}
                  width={1000}
                  height={667}
                  alt={plan.imageAlt}
                  sizes="(max-width: 700px) 90vw, (max-width: 1000px) 43vw, 400px"
                />
              </div>
              <div className="plan-body">
                <span className="plan-category">{plan.category}</span>
                <h3>{plan.name}</h3>
                <div className="plan-price">
                  <span>R$</span>
                  <strong>{plan.price}</strong>
                  <span>/mês</span>
                </div>
                <span className="free-installation">
                  <Wrench size={14} aria-hidden="true" />
                  Instalação grátis
                </span>
                {plan.id === "caminhao" && (
                  <p className="telemetry-description">
                    Para caminhões e operações que precisam de acompanhamento
                    avançado.
                  </p>
                )}
                <ul>
                  {plan.benefits.map((benefit) => (
                    <li key={benefit}>
                      <Check size={17} strokeWidth={2} aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <a
                  className={`button ${i === 1 ? "button-gold" : "button-outline"}`}
                  href={whatsappUrl(plan.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {plan.cta}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <PlanFinder />
      </div>
    </section>
  );
}
