# Vetrix · Landing page do Pack "Claude para o seu negócio"

Abra a pasta no VS Code e rode com a extensão **Live Server** (botão "Go Live"), ou simplesmente abra `index.html` no navegador.

## Estrutura
```
vetrix-landing/
├── index.html          # página (todas as seções do funil)
├── css/style.css       # identidade Vetrix: cores, tipos, grade de pontos, responsivo
├── js/main.js          # contador, abas, demonstração, menu, UTMs, animações
└── assets/img/         # logo, símbolo e favicon oficiais da Vetrix (SVG)
```

## O que ajustar antes de publicar
- **Data do fim do lote**: em `js/main.js`, `CONFIG.launchEnd` (hoje: 13/12/2026 às 23:59). Quando a data passa, o contador some sozinho.
- **Checkout**: `CONFIG.checkoutUrl` já aponta para https://pay.cakto.com.br/fqgexzz_1389283. As UTMs da URL da página são repassadas para o checkout automaticamente.
- **Pixel/GA4**: se instalar o Meta Pixel ou o GA4 no `<head>`, o clique em comprar já dispara `InitiateCheckout` / `begin_checkout`.
- **Depoimentos**: a página não tem depoimentos de propósito. Quando tiver prints reais de compradores, vale adicionar uma seção entre "Como funciona" e "Oferta".
- **Fotos**: são do Unsplash (uso gratuito), carregadas por link. Se alguma não abrir, aparece o símbolo Vetrix no lugar. Para trocar, edite o `src` das tags `<img class="js-img">`.

## Funil (ordem das seções)
Barra de lote → Hero com CTA → Dor → Virada ("o problema não é a ferramenta") → Solução → 5 capítulos → Demonstração entra/sai → 5 skills → Como funciona → Para quem é / não é → Oferta com ancoragem R$ 47 → R$ 39,90 → Garantia de 7 dias → FAQ → CTA final + CTA fixo no celular.
