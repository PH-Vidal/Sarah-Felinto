# Sarah Felinto — Cobertura de Eventos & Audiovisual

Site institucional e portfólio one-page de **Sarah Felinto**, com foco em **Cobertura de Eventos & Audiovisual** em **Curitiba e Região**.

## Estrutura do Site

- **Hero de impacto:** apresentação principal com espaço para foto ou vídeo de evento e botão direto para orçamento no WhatsApp.
- **Sobre Mim:** apresentação pessoal, região de atendimento (`Curitiba e Região`) e link para o Instagram (`@sarahfelintomaker`).
- **Cobertura & Entregas:** detalhamento das entregas (Stories em tempo real, Reels/TikTok, bastidores e entrevistas rápidas, entrega expressa e material bruto), tipos de evento atendidos e nota sobre prazo e disponibilização online dos arquivos.
- **Portfólio:** vitrine 9:16 com filtros por categoria (*Casamento, Aniversário Infantil, Corporativo, Shows & Entretenimento, Despedida de Solteiro e Social Media*), preparada para vídeos verticais (Reels) e fotos.
- **Contato & WhatsApp flutuante:** links diretos para WhatsApp `(41) 99168-5754`, Instagram `@sarahfelintomaker` e e-mail `contato.sarahfelinto@gmail.com`.

## Como adicionar as mídias novas quando a Sarah enviar

1. **Nova logo:** salve em `images/logo-sarah-felinto-nova.png` (ou `.svg`) e troque o bloco `.logo-wordmark` no `<header>` de `index.html` pelo `<img>` comentado logo acima dele.
2. **Mídia do Hero (foto ou vídeo de evento):** salve em `images/hero-evento.jpg` ou `videos/hero-evento.mp4` e substitua `.hero-placeholder` em `index.html` usando o trecho comentado em `.hero-frame`.
3. **Nova foto "Sobre Mim":** substitua o arquivo `images/sarah-felinto-perfil.jpg` (proporção ideal 4:5).
4. **Vídeos verticais (Reels 9:16) e fotos do Portfólio:** salve os vídeos em uma pasta `videos/` (MP4 leve) e capas/fotos em `images/`. Em cada `.portfolio-media` do `index.html`, substitua o `.media-placeholder` pelo bloco `<video>` + `<button class="reel-play-btn">` ou `<img>` já documentado nos comentários.
5. **Imagem de compartilhamento (WhatsApp/Instagram):** atualize `images/og-image.jpg` (1200×630) com a nova identidade.
6. **Plataforma de entrega dos materiais:** se ela confirmar que envia via Google Drive, basta ajustar o texto em `.delivery-note` no `index.html`.
