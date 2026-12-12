# Arte e arquivos

Ferramenta: **Image Gen integrada**, sem CLI de geração ou API paga configurada no projeto. A logo enviada pelo usuário é a única marca utilizada, com formato e cores preservados. A cópia WebP apenas redimensiona a arte e remove margens transparentes.

## Arquivos finais

- `public/images/logo-fao.webp`: derivado otimizado da logo oficial que permanece na raiz do projeto.
- `public/images/vehicles.webp`: composição principal de caminhão, caminhonete, sedã e moto.
- `public/images/moto.webp`, `carro.webp`, `caminhao.webp`: imagens individuais para os planos e a seção de frotas.
- `src/app/opengraph-image.jpg`: enquadramento social da composição automotiva.
- `src/app/icon.png`: ícone derivado da marca oficial.
- `docs/concepts/hero.png`, `live.png`, `pricing.png`, `continuation.png`: conceitos usados na direção e comparação visual.

As imagens de veículos são ilustrativas e foram criadas para este projeto. Nenhuma foto de cliente ou depoimento foi gerado.

## Prompts finais dos ativos

Composição principal:

> Use case: product-mockup. Generate a standalone hero production asset for premium vehicle tracking website. A photoreal cinematic automotive studio group photograph, landscape 1536x1024: large modern dark navy semi truck at back left, dark graphite pickup truck back right, sleek dark graphite premium sports sedan front left, black sport motorcycle front right. All FOUR fully visible with room around them, three-quarter view aimed toward left, natural accurate wheels and proportions, no recognizable manufacturer logo, no text or typography, no website UI, no radar or overlays. Very dark almost black navy #050810 background seamless at edges, floor dark slightly reflective, luxurious soft gold rim lighting, high-end automotive commercial photography. Composition vehicles fill middle 85% width and 70% height, all fit frame, plenty space above truck. Fine metallic surfaces, believable real photo detailing, soft warm light behind. This is asset only, website headings and UI added separately in HTML. Avoid banners, labels, people, watermarks. Match navy black and subtle gold luxury tracking brand.

Imagens individuais, com três substituições de `{subject}`:

> Use case: product-mockup. Standalone cinematic photoreal automotive commercial photograph for FAO vehicle tracking website pricing. Subject: {subject}. Landscape 1536x1024. Entire vehicle visible centered in frame with space on every side, realistic proportions. Seamless very dark navy #050810 background and dark floor, subdued warm golden rim lighting along the body, premium real vehicle photography, polished black metallic material. No recognizable maker logos, no text, no watermark, no website elements, no UI, no gold graphics or radar. Match luxury automotive navy and gold brand.

- Moto: `black sport motorcycle, three-quarter front view toward the left`.
- Carro: `graphite premium sport sedan, three-quarter front view toward the left`.
- Caminhão: `modern dark navy semi trailer truck, three-quarter front view toward the left`.

Os mapas e mockups funcionais são construídos em HTML/CSS/SVG, conforme o briefing. A imagem da página conceitual nunca é utilizada como interface ou banner de texto.
