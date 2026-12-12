import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { company } from "@/lib/config";
import { Logo, ContactLink } from "@/components/ui";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Privacidade | FAO Rastreamento Veicular",
  description:
    "Saiba como este site institucional da FAO utiliza informações e como entrar em contato sobre privacidade.",
  ...(company.siteUrl ? { alternates: { canonical: "/privacidade" } } : {}),
};

export default function Privacy() {
  return (
    <>
      <header className="privacy-header container">
        <Logo />
        <Link className="text-link" href="/">
          <ArrowLeft size={17} />
          Voltar ao site
        </Link>
      </header>
      <main className="privacy-content container">
        <span className="eyebrow">
          <span />
          Transparência em cada conexão
        </span>
        <h1>Política de privacidade</h1>
        <p>
          Esta página explica o funcionamento do site institucional da{" "}
          {company.name}. O contato da empresa para dúvidas é {company.phone}.
        </p>
        <h2>Informações neste site</h2>
        <p>
          O site apresenta planos e recursos de rastreamento. Não exige cadastro
          nem possui formulário de coleta de dados. A demonstração FAO Live e as
          interfaces ilustrativas usam dados fictícios, sem acesso à sua
          localização e sem conexão com veículos reais.
        </p>
        <h2>Preferência de tema</h2>
        <p>
          Ao escolher o tema claro ou escuro, sua preferência é armazenada
          localmente no navegador com a chave “fao-theme”. Essa preferência não
          é enviada à FAO. Você pode removê-la nas configurações de dados do seu
          navegador.
        </p>
        <h2>Contato pelo WhatsApp e Instagram</h2>
        <p>
          Ao acessar um link para o WhatsApp ou Instagram, você passa a utilizar
          um serviço de terceiros, sujeito às políticas de privacidade desse
          serviço. Os botões do WhatsApp preenchem uma mensagem sobre o plano
          escolhido; o envio depende da sua ação dentro do aplicativo. As
          informações que você fornecer nessa conversa serão utilizadas para
          atender à sua solicitação.
        </p>
        <h2>Hospedagem e recursos externos</h2>
        <p>
          O provedor de hospedagem pode processar registros técnicos necessários
          ao funcionamento e à segurança do site, como endereço IP, data de
          acesso e informações do navegador. As fontes e imagens do site são
          servidas pela própria aplicação.
        </p>
        <h2>Medição e publicidade</h2>
        <p>
          Esta versão não carrega Google Analytics, Google Ads, Meta Pixel ou
          outros rastreadores de publicidade. Caso essas ferramentas sejam
          adotadas, esta política deverá ser atualizada e as escolhas de
          privacidade correspondentes deverão ser oferecidas antes da sua
          ativação.
        </p>
        <h2>Suas solicitações</h2>
        <p>
          Para esclarecer dúvidas ou solicitar informações sobre os dados que
          você compartilhou com a FAO em um atendimento, entre em contato com
          nossa equipe pelo canal oficial.
        </p>
        <ContactLink>Falar com a FAO</ContactLink>
      </main>
      <Footer />
    </>
  );
}
