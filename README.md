# FAO Rastreamento Veicular

Website institucional em Next.js 16, React 19 e TypeScript, preparado para Vercel. Logo oficial preservada, arte automotiva própria otimizada, demonstrações exclusivamente locais e contato pelo WhatsApp oficial.

## Executar

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

No Windows com bloqueio de scripts do PowerShell, utilize `npm.cmd` no lugar de `npm`.

Acesse http://localhost:3000. Para verificar a versão de produção:

```bash
npm run build
npm start
```

## Publicar na Vercel

1. Importe esta pasta/repositório na Vercel com o preset **Next.js**.
2. Adicione `NEXT_PUBLIC_SITE_URL` com o endereço HTTPS oficial, sem barra final, por exemplo o domínio que a FAO efetivamente registrar. Não utilize um domínio de exemplo em produção.
3. Faça o deploy. O comando de build é `npm run build`; a saída é gerenciada automaticamente pelo preset.
4. Após vincular o domínio, confira `/robots.txt`, `/sitemap.xml`, a URL canônica e a prévia social. Envie o sitemap às ferramentas de busca, se desejado.

O domínio oficial não foi fornecido. Até sua definição, o código evita inventar URLs canônicas e retorna um sitemap sem endereços. Definir `NEXT_PUBLIC_SITE_URL` **antes do build de publicação** gera as URLs absolutas de sitemap, Open Graph, dados estruturados e canônicas. Sem essa variável, o Next.js emite um aviso de base de metadados na execução local.

Verificações opcionais: `GOOGLE_SITE_VERIFICATION` e `BING_SITE_VERIFICATION`. As chaves de verificação de propriedade são públicas e não são credenciais de API. Consulte [.env.example](.env.example).

## Atualizar informações

O arquivo [src/lib/config.ts](src/lib/config.ts) centraliza contatos, mensagens, preços, benefícios dos planos, links, FAQ e depoimentos. Altere `prices` para atualizar automaticamente os valores da página, mensagens comerciais e dados estruturados.

- `company`: marca e contatos oficiais.
- `prices` e `plans`: valores, benefícios e mensagens de contratação.
- `faqs`: perguntas e respostas exibidas na página e no JSON-LD.
- `testimonials`: inicialmente vazio. A seção só aparece quando houver depoimentos reais cadastrados. Use fotos locais autorizadas em `public/images/`.

O atendimento geográfico deve ser confirmado pela equipe. Nenhuma cidade, taxa, fidelidade, número de clientes ou taxa de recuperação foi inventada.

## Interações

- Cabeçalho fixo, menu mobile, navegação por teclado e fechamento com Escape.
- O celular FAO LIVE na abertura (`/#fao-live`) usa React, SVG, CSS e Framer Motion. O trajeto e os últimos 20 registros por veículo ficam na memória da página. A demonstração começa pausada se o visitante prefere movimento reduzido. É possível retomá-la pelo botão da tela.
- Tema escuro inicial; preferência de tema persistida localmente.
- FAO Live com sete recursos, bloqueio/desbloqueio simulado, mapa, velocidade, consumo e motorista fictícios, com pausa.
- Seletor de moto, carro, caminhão e frota, com preço e mensagem específicos no WhatsApp.
- FAQ animado; animações pausáveis e respeito a `prefers-reduced-motion`.
- Mockup de aplicativo identificado como ilustrativo. Não há links de lojas sem os endereços oficiais.

Não há banco de dados, formulário de cadastro, login, API de GPS nem acesso à localização do visitante. A demonstração nunca envia comandos a veículos reais. Abrir o WhatsApp apenas preenche a mensagem; o visitante decide enviá-la.

## Privacidade e métricas

Página `/privacidade` com explicação do funcionamento desta implementação. Nenhum tracker de publicidade ou analytics está ativo. `src/lib/analytics.ts` disponibiliza eventos locais com bloqueio por consentimento, para uma futura integração. Antes de ativar qualquer provedor, conectar o gerenciador de consentimento, rever a política conforme a operação real e carregar os scripts somente após a escolha apropriada do visitante.

## Verificação

```bash
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
```

Os testes precisam de um servidor em execução. `PLAYWRIGHT_BASE_URL` permite apontar para a versão de produção; `PLAYWRIGHT_CHROMIUM_EXECUTABLE` é opcional para usar uma instalação existente do Chromium. Testes cobrem conversão, mensagens, simulações, teclado, temas, FAQ, imagens, metadados e acessibilidade automatizada nos dois temas. A verificação de overflow percorre 320, 375, 390, 768, 1024, 1440, 1536 e 1920 px.

## Estrutura

```text
src/app/             Rotas, metadados e estilos
src/components/      Seções e controles reutilizáveis
src/lib/config.ts    Conteúdo comercial e configuração
public/images/       Logo oficial e fotografias ilustrativas WebP
tests/               Testes Playwright e axe
docs/                Direção visual, conceitos e verificação
```

As páginas são pré-renderizadas. Textos, preços e navegação são HTML rastreável. Imagens usam `next/image`, dimensões estáveis e carregamento tardio abaixo da primeira dobra. As fontes são servidas pela própria aplicação. O build inicial requer rede para obter as fontes via `next/font`.
