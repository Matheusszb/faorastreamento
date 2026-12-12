import { Logo } from "@/components/ui";
import Link from "next/link";
export default function NotFound() {
  return (
    <main className="not-found container">
      <Logo />
      <span className="eyebrow">Página não encontrada</span>
      <h1>
        Vamos voltar
        <br />
        ao caminho certo.
      </h1>
      <p>O endereço que você procura não está disponível.</p>
      <Link href="/" className="button button-gold">
        Voltar ao início
      </Link>
    </main>
  );
}
