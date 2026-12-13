import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Instagram, Phone } from "lucide-react";
import { company, navigation, plans, whatsappUrl } from "@/lib/config";
import { ContactLink, Logo, WhatsAppIcon } from "./ui";

export function FinalCTA() {
  return (
    <section className="final-cta" id="contato">
      <div className="container">
        <Image
          className="cta-watermark"
          src="/images/simbolo-fao.webp"
          width={500}
          height={598}
          alt=""
          sizes="700px"
        />
        <div className="cta-copy reveal">
          <span className="eyebrow">
            <span />
            Sua melhor opção de segurança
          </span>
          <h2>
            Seu patrimônio protegido.
            <br />
            <span>
              Sua tranquilidade
              <br />
              em primeiro lugar.
            </span>
          </h2>
          <p>
            Contrate agora seu rastreamento veicular com mensalidades a partir
            de R$ {plans[0].price} e instalação gratuita.
          </p>
          <div className="cta-actions">
            <ContactLink className="shine-button">
              <WhatsAppIcon />
              QUERO PROTEGER MEU VEÍCULO
            </ContactLink>
            <a className="text-link" href="#planos">
              Conhecer os planos
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Logo footer />
            <p>{company.slogan}</p>
            <a
              className="social-link"
              href={company.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={17} />
              {company.instagramHandle}
            </a>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            {navigation
              .filter((item) =>
                [
                  "#tecnologia",
                  "#diferenciais",
                  "#aplicativo",
                  "#perguntas",
                ].includes(item.href),
              )
              .map((item) => (
                <a href={`/${item.href}`} key={item.href}>
                  {item.label === "FAQ" ? "Perguntas frequentes" : item.label}
                </a>
              ))}
          </div>
          <div className="footer-column">
            <h3>Sua proteção</h3>
            {plans.map((plan) => (
              <a key={plan.id} href={`/#plano-${plan.id}`}>
                {plan.name}
              </a>
            ))}
            <Link href="/#frotas">Soluções para frotas</Link>
          </div>
          <div className="footer-column footer-contact">
            <h3>Vamos conversar?</h3>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <Phone size={17} />
              {company.phone}
            </a>
            <p>
              Fale com a equipe para consultar a disponibilidade de instalação
              na sua região.
            </p>
            <a
              className="footer-whatsapp"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {company.name}. Todos os direitos
            reservados.
          </span>
          <Link href="/privacidade">Política de privacidade</Link>
          <a
            href="https://mtsarts.com.br"
            target="_blank"
            rel="noopener noreferrer"
          >
            Desenvolvido por <strong>MTS ARTS</strong>
          </a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a FAO pelo WhatsApp"
    >
      <WhatsAppIcon size={27} />
      <span>Como podemos ajudar?</span>
    </a>
  );
}
