# Verificação de entrega

Conferência local em 12/12/2026. A implementação foi verificada fielmente em relação à direção e aos conceitos adotados, com as adaptações explícitas abaixo. Não se trata de uma promessa de equivalência pixel a pixel com imagens geradas.

## Método visual

O Browser/IAB foi tentado primeiro e retornou **“The browser access host is unavailable”**. A revisão continuou com Playwright/Chromium, em desktop 1536 × 1024 (dimensão nativa dos conceitos de hero, tecnologia e planos) e mobile 390 × 844. As imagens conceituais e as capturas da implementação foram abertas com `view_image` no mesmo ciclo de revisão. As seções foram percorridas para carregar suas imagens antes das capturas.

Referências: [hero](concepts/hero.png), [FAO Live](concepts/live.png), [planos](concepts/pricing.png) e [continuação](concepts/continuation.png). Prévias finais: [desktop](preview-desktop.png) e [mobile](preview-mobile.png). O conceito de continuação é uma visão condensada; o site expande cada seção para acomodar o conteúdo integral e a responsividade.

## Comparação e refinamento

| Ponto inspecionado | Resultado e ajuste |
| --- | --- |
| Marca | Substituídas todas as aproximações de marca dos conceitos pela logo oficial. Proporções e cores preservadas; escudo original visível na chamada final. |
| Primeira dobra | Título em quatro linhas, oferta, instalação gratuita e duas chamadas preservados. Veículos em uma imagem própria, separada dos textos HTML. |
| Tipografia | Sora nos títulos e Inter nos textos. Aumentados os tamanhos de navegação, benefícios, FAQ e controles após a primeira captura. |
| Cor | Preto #050810, azul-marinho #07152B, dourado #D4AF37, superfícies claras na conscientização. Tema claro verificado separadamente. |
| Imagens | Quatro categorias no hero e três imagens individuais de plano. Corrigidos enquadramento e integração das bordas da composição principal. Sem sobreposição aos controles. |
| Tecnologia | Mapa, percurso, estados selecionados e indicadores reconstruídos em SVG/HTML; sete recursos com estados funcionais. Bloqueio altera apenas a simulação. |
| Planos | Três preços oficiais, instalação grátis, benefícios e mensagens correspondentes. Destaque central sem alegação inventada de popularidade. |
| Seções seguintes | Alternância entre lista aberta, planos, composição de frota, smartphone tridimensional, linha do tempo e FAQ. Sem depoimentos fictícios. |
| Mobile | Menu recolhido, controles com foco e alvos claros, planos empilhados, mapa adaptado e smartphone preservado. Oito larguras sem overflow horizontal. |
| Movimento | Pausa local e global, movimento reduzido, interrupção de animações fora da tela. A entrada de conteúdo usa Web Animations sem alterar classes durante a hidratação. |

Diferenças intencionais: prevalecem o texto e os dados do briefing; a navegação usa “Perguntas frequentes” por extenso; os cinco status solicitados aparecem no desktop e dois são priorizados no celular; foi acrescentado “Visual ilustrativo”. O plano de telemetria não recebe bloqueio remoto por inferência. Mockups são interfaces ilustrativas em código. Não há cobertura nacional, avaliações ou números de clientes inventados. Não foram identificadas divergências visuais materiais pendentes nos fluxos inspecionados.

**Comparação do texto acima da dobra:** título, descrição, valores, instalação e chamadas conferidos com o briefing. Os rótulos de status também vêm do pedido. Nenhuma promessa comercial nova foi acrescentada. Alterações em relação ao texto resumido dos conceitos estão identificadas acima e em `design.md`.

## Verificação funcional e técnica

- `npm run build`: aprovado; páginas pré-renderizadas.
- `npm run typecheck` e `npm run lint`: aprovados.
- Playwright: **9 testes aprovados**, uma execução duplicada de responsividade mobile dispensada porque a mesma verificação já percorre todas as larguras no teste desktop.
- axe: sem violações detectadas nos escopos WCAG 2 A/AA, WCAG 2.1 AA e boas práticas, nos temas claro e escuro e nos dois tamanhos de tela. A automação não substitui toda avaliação humana de acessibilidade.
- Auditoria de dependências de produção: **0 vulnerabilidades conhecidas** na execução.
- Sem erros de JavaScript na navegação final inspecionada.

Caminho principal verificado: escolher Moto/Carro/Caminhão/Frota → conferir resultado → obter link oficial de WhatsApp com a opção e o preço corretos. Os links foram inspecionados sem enviar mensagens. Também verificados menu e Escape, persistência do tema, teclado nos recursos, sete estados FAO Live, bloqueio/desbloqueio e FAQ.

Larguras verificadas: **320, 375, 390, 768, 1024, 1440, 1536 e 1920 px**.

## Desempenho local

Lighthouse em servidor de produção, com as configurações padrão de cada perfil:

| Perfil | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | ---: | ---: | ---: | ---: |
| Desktop | 82 | 100 | 100 | 100 |
| Mobile simulado | 76 | 100 | 100 | 100 |

No mobile: FCP 0,9 s; LCP 1,7 s; CLS 0; TBT 1.230 ms. No desktop: FCP 0,2 s; LCP 0,5 s; TBT 420 ms. Foram aplicados WebP, prioridade explícita da imagem principal, fontes locais, HTML pré-renderizado e adiamento da renderização das seções fora da tela. **A meta de desempenho superior a 90 não foi atingida nesta máquina**; o custo inicial de processamento permanece como limitação medida. Esses resultados locais variam com máquina, rede, hospedagem e versão do navegador e não representam dados de usuários reais.

## Domínio e publicação

O domínio oficial não foi fornecido. `NEXT_PUBLIC_SITE_URL` deve ser definido antes do build na Vercel para gerar canônicas, sitemap e URLs sociais corretas. O aviso local de `metadataBase` está documentado. O projeto foi preparado para publicação, sem realizar um deploy externo nesta entrega.
