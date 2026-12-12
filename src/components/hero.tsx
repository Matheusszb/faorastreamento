import { LiveScene } from "./fao-live/scene";
import { plans } from "@/lib/config";
import {
  ArrowDown,
  ArrowRight,
  Clock3,
  Headphones,
  MapPin,
  Radio,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { ContactLink, WhatsAppIcon } from "./ui";

const benefits = [
  { icon: Clock3, title: "Monitoramento", text: "24 horas" },
  { icon: MapPin, title: "Localização", text: "via GPS" },
  { icon: Wrench, title: "Instalação", text: "gratuita" },
  { icon: Headphones, title: "Suporte", text: "especializado" },
];

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-main container">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">
            <span />
            Tecnologia avançada em segurança veicular
          </span>
          <h1 id="hero-title">
            Seu veículo
            <br />
            protegido.
            <br />
            <span>
              Seu controle em
              <br className="hero-break" /> qualquer lugar.
            </span>
          </h1>
          <p>
            Monitore, localize e acompanhe seu veículo em tempo real. Tecnologia
            inteligente para proteger seu patrimônio e proporcionar mais
            tranquilidade todos os dias.
          </p>
          <div className="hero-offer">
            <div>
              <small>A partir de</small>
              <strong>
                R$ {plans[0].price}
                <span>/mês</span>
              </strong>
            </div>
            <span className="installation">
              <Wrench size={25} />
              Instalação grátis!
            </span>
          </div>
          <div className="hero-buttons">
            <a className="button button-gold" href="#planos">
              Conhecer os planos
              <ArrowRight size={20} aria-hidden="true" />
            </a>
            <ContactLink secondary arrow={false}>
              <WhatsAppIcon />
              Falar no WhatsApp
            </ContactLink>
          </div>
          <a className="hero-demo-link" href="#fao-live">
            Testar o FAO LIVE <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <LiveScene />
      </div>
      <div className="benefit-strip container">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div className="strip-item" key={title}>
            <Icon size={32} strokeWidth={1.6} aria-hidden="true" />
            <span>
              {title}
              <strong>{text}</strong>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Awareness() {
  return (
    <section className="awareness" aria-labelledby="awareness-title">
      <div className="container">
        <h2 id="awareness-title">
          Seu patrimônio merece
          <br />
          mais do que <span>sorte.</span>
        </h2>
        <p>
          Imprevistos podem acontecer a qualquer momento. Com a tecnologia da
          FAO, você acompanha seu veículo e tem acesso a ferramentas que ajudam
          a aumentar sua segurança.
        </p>
        <div className="awareness-features">
          {[
            { icon: Clock3, text: "Monitoramento 24h" },
            { icon: MapPin, text: "Localização em tempo real" },
            { icon: Radio, text: "Controle pelo celular" },
            { icon: ShieldCheck, text: "Bloqueio e desbloqueio remoto" },
          ].map(({ icon: Icon, text }) => (
            <div key={text}>
              <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
