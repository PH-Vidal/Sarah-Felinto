# Sarah Felinto — Cobertura de Eventos & Audiovisual

Site institucional e portfólio one-page de **Sarah Felinto**, com foco em **Cobertura de Eventos & Audiovisual** e **Conteúdo Mobile** em **Curitiba e Região**.

- **Site oficial:** [https://sarahfelinto.com.br](https://sarahfelinto.com.br)
- **Instagram:** [@sarahfelintomaker](https://www.instagram.com/sarahfelintomaker/)
- **WhatsApp:** (41) 98487-3577
- **E-mail:** contato.sarahfelinto@gmail.com

## Estrutura do Site

- **Hero:** apresentação principal com clipe mudo otimizado de 10s (`videos/aniversario-luiza-hero.mp4`), capa com `preload` para LCP e CTA direto para orçamento no WhatsApp.
- **Sobre Mim (`Prazer, Sarah Felinto`):** apresentação pessoal, atuação em **Curitiba e Região** e link para o Instagram.
- **Cobertura & Entregas:** detalhamento dos serviços (Stories em tempo real / Storymaker, vídeos curtos para Reels & TikTok, bastidores e entrevistas rápidas, vídeos institucionais), prazos (entrega expressa para eventos; até 7 dias úteis para institucionais) e entrega de editados e material bruto via **Google Drive**.
- **Portfólio:** vitrine vertical 9:16 com 8 vídeos reais (eventos, casamentos, aniversários, shows e institucionais), filtros por categoria e botão **Exibir tudo**, com carregamento sob demanda (`preload="none"`).
- **Contato & SEO:** links diretos de contato, WhatsApp flutuante, Open Graph (`images/og-image.jpg`), dados estruturados Schema.org (`ProfessionalService` + `ItemList` de `VideoObject`), `robots.txt` e `sitemap.xml`.

## Deploy e Hospedagem

O site é publicado automaticamente na **Cloudflare (Workers Static Assets)** a partir da branch `main`:

- `wrangler.jsonc`: configuração dos arquivos estáticos na raiz (`workers_dev` e `preview_urls` desativados para manter o SEO exclusivo em `sarahfelinto.com.br`).
- `.assetsignore`: exclui arquivos internos do repositório da publicação.
- `_headers`: cabeçalhos de segurança e cache de 30 dias para `/videos/*` e `/images/*`.

## Como adicionar novos vídeos no portfólio

1. Exporte o vídeo vertical em **MP4 H.264 720p** (`yuv420p`, `bt709`, `+faststart`, abaixo de 25 MB) em `videos/` e gere uma capa leve `.jpg` em `images/`.
2. Adicione o novo `<article class="portfolio-item">` em `index.html` seguindo a estrutura dos cards existentes (com `preload="none"` e `poster` apontando para a capa).
3. Atualize o bloco JSON-LD (`ItemList`) em `index.html` e a data `<lastmod>` em `sitemap.xml`.
4. Faça `git push` para a branch `main` — a Cloudflare publica a atualização automaticamente.
