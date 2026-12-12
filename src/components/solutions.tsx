import Image from "next/image";
import {
  Activity,
  ArrowRight,
  CarFront,
  Check,
  ChevronRight,
  Fuel,
  Gauge,
  Layers,
  LockKeyhole,
  MapPin,
  Radio,
  ShieldCheck,
  Smartphone,
  UserRound,
} from "lucide-react";
import { company } from "@/lib/config";
import { ContactLink, SectionHeading } from "./ui";
import { MapGraphic } from "./map-graphic";

const fleetBenefits = [
  { icon: MapPin, title: "Acompanhamento de veículos" },
  { icon: Gauge, title: "Monitoramento de velocidade" },
  { icon: Fuel, title: "Consumo de combustível" },
  { icon: Activity, title: "Telemetria avançada" },
  { icon: UserRound, title: "Identificação de motoristas" },
  { icon: Layers, title: "Centralização de informações" },
];

export function FleetSolutions() {
  return (
    <section id="frotas" className="section fleet-section">
      <div className="container fleet-layout">
        <div className="fleet-copy reveal">
          <SectionHeading label="Soluções para frotas">
            Mais controle.
            <br />
            Mais inteligência.
            <br />
            <span>
              Melhor gestão
              <br />
              da sua frota.
            </span>
          </SectionHeading>
          <p>
            Tecnologia de rastreamento e telemetria para empresas,
            transportadoras e gestores que precisam acompanhar sua operação de
            perto.
          </p>
          <div className="fleet-benefits">
            {fleetBenefits.map(({ icon: Icon, title }) => (
              <div key={title}>
                <Icon size={23} strokeWidth={1.4} aria-hidden="true" />
                <span>{title}</span>
              </div>
            ))}
          </div>
          <ContactLink message={company.fleetMessage}>
            Solicitar proposta para minha frota
          </ContactLink>
        </div>
        <div className="fleet-visual reveal">
          <Image
            className="fleet-truck"
            src="/images/caminhao.webp"
            width={1000}
            height={667}
            alt="Caminhão moderno para ilustrar as soluções FAO de rastreamento e telemetria de frotas"
            sizes="(max-width: 700px) 100vw, 58vw"
          />
          <div className="fleet-dashboard">
            <div className="fleet-dashboard-header">
              <strong>
                <span>{"//"}</span> FAO <em>FROTAS</em>
              </strong>
              <span>Visão ilustrativa</span>
            </div>
            <MapGraphic paused compact />
            <div className="fleet-dashboard-bottom">
              <CarFront size={18} />
              <div>
                Veículo de demonstração
                <span>
                  <i className="status-dot" />
                  Em acompanhamento
                </span>
              </div>
              <ChevronRight size={17} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneMockup() {
  return (
    <div className="phone-composition">
      <div className="phone-orbit" />
      <div className="phone">
        <div className="phone-screen">
          <div className="phone-status">
            <span>09:41</span>
            <span>
              <Radio size={10} /> <span className="phone-battery" />
            </span>
          </div>
          <div className="phone-camera" />
          <div className="phone-header">
            <Image
              src="/images/logo-fao.webp"
              width={700}
              height={309}
              alt="FAO Rastreamento"
              sizes="100px"
            />
            <span>
              <i className="status-dot" />
              Conectado
            </span>
          </div>
          <div className="phone-map">
            <MapGraphic paused compact />
            <div className="phone-map-label">
              <MapPin size={12} />
              Localização do veículo
            </div>
          </div>
          <div className="phone-vehicle">
            <span className="phone-vehicle-icon">
              <CarFront size={26} strokeWidth={1.3} />
            </span>
            <div>
              <strong>Meu veículo</strong>
              <span>
                <i className="status-dot" />
                Monitoramento ativo
              </span>
            </div>
            <ChevronRight size={17} />
          </div>
          <div className="phone-telemetry">
            <div>
              <span>Velocidade</span>
              <strong>
                48 <small>km/h</small>
              </strong>
            </div>
            <div>
              <span>Sinal GPS</span>
              <strong className="phone-gps">Conectado</strong>
            </div>
          </div>
          <div className="phone-lock">
            <LockKeyhole size={14} />
            <span>Bloqueio e desbloqueio remoto</span>
          </div>
          <div className="phone-nav">
            <MapPin />
            <ShieldCheck />
            <Activity />
            <UserRound />
          </div>
          <div className="phone-home-indicator" />
        </div>
      </div>
      <span className="phone-caption">
        Interface ilustrativa · Dados fictícios
      </span>
    </div>
  );
}

export function Application() {
  return (
    <section className="section app-section" id="aplicativo">
      <div className="container app-layout">
        <div className="app-visual reveal">
          <PhoneMockup />
        </div>
        <div className="app-copy reveal">
          <SectionHeading label="Conexão com sua tranquilidade">
            Seu veículo
            <br />
            na{" "}
            <span>
              palma da
              <br />
              sua mão.
            </span>
          </SectionHeading>
          <p>
            Acompanhe a localização do seu veículo, consulte informações e tenha
            acesso aos recursos de segurança diretamente pelo celular.
          </p>
          <ul className="app-benefits">
            <li>
              <Check size={17} />
              Localização em tempo real
            </li>
            <li>
              <Check size={17} />
              Informações de monitoramento e telemetria
            </li>
            <li>
              <Check size={17} />
              Recursos de segurança ao seu alcance
            </li>
          </ul>
          <ContactLink secondary message={company.appMessage}>
            Saiba como acessar o aplicativo
          </ContactLink>
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Escolha seu plano.",
    text: "A proteção ideal para seu veículo ou sua operação.",
    icon: ShieldCheck,
  },
  {
    title: "Fale com nossa equipe.",
    text: "Entre em contato pelo WhatsApp e tire suas dúvidas.",
    icon: Smartphone,
  },
  {
    title: "Agende sua instalação.",
    text: "Combine a instalação gratuita com a equipe FAO.",
    icon: MapPin,
  },
  {
    title: "Acompanhe seu veículo.",
    text: "Comece a usar a tecnologia a favor da sua tranquilidade.",
    icon: CarFront,
  },
];

export function HowItWorks() {
  return (
    <section className="section process-section" id="como-funciona">
      <div className="container">
        <SectionHeading label="Simples do primeiro contato à proteção" center>
          Mais segurança.
          <br />
          <span>Em quatro passos.</span>
        </SectionHeading>
        <ol className="process-timeline">
          {steps.map(({ title, text, icon: Icon }, i) => (
            <li className="reveal" key={title}>
              <div className="process-step">
                <span>0{i + 1}</span>
                <div />
                <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              {i === 0 && (
                <a href="#planos">
                  Ver os planos
                  <ArrowRight size={14} />
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
