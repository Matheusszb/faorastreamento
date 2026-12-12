import {
  Activity,
  Clock3,
  Headphones,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Smartphone,
  UserRound,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "./ui";
import { plans } from "@/lib/config";

const items = [
  {
    icon: Wrench,
    title: "Instalação gratuita",
    description: "Comece a proteger seu veículo com instalação grátis.",
  },
  {
    icon: Clock3,
    title: "Monitoramento 24 horas",
    description: "Tecnologia para acompanhar seu patrimônio todos os dias.",
  },
  {
    icon: MapPin,
    title: "Rastreamento via GPS",
    description: "Acompanhe a localização do seu veículo em tempo real.",
  },
  {
    icon: LockKeyhole,
    title: "Bloqueio e desbloqueio remoto",
    description: "Recursos de segurança nos planos para carros e motos.",
  },
  {
    icon: Smartphone,
    title: "Acompanhamento pelo aplicativo",
    description: "As informações do seu veículo, direto no celular.",
  },
  {
    icon: Headphones,
    title: "Suporte especializado",
    description: "Uma equipe para orientar você em cada etapa.",
  },
  {
    icon: ShieldCheck,
    title: "Planos acessíveis",
    description: `Escolha sua proteção a partir de R$ ${plans[0].price} por mês.`,
  },
  {
    icon: Activity,
    title: "Telemetria avançada",
    description: "Mais informações para acompanhar sua operação.",
  },
  {
    icon: UserRound,
    title: "Gestão de motoristas",
    description: "Identificação e informações no plano de telemetria.",
  },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="section differentials">
      <div className="container differentials-layout">
        <div className="differentials-intro reveal">
          <SectionHeading label="Proteção que faz a diferença">
            Por que escolher
            <br /> a <span>FAO?</span>
            <br />
          </SectionHeading>
          <p>
            Segurança, tecnologia e tranquilidade para quem valoriza seu
            patrimônio.
          </p>
          <div className="brand-signature">
            <ShieldCheck size={24} strokeWidth={1.4} />
            <span>
              Sua melhor opção
              <br />
              <strong>de segurança.</strong>
            </span>
          </div>
        </div>
        <div className="differentials-list">
          {items.map(({ icon: Icon, title, description }) => (
            <article className="differential-item reveal" key={title}>
              <Icon size={26} strokeWidth={1.4} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
