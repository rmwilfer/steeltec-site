# STEELTEC – site institucional

Site estático (HTML, CSS e JavaScript simples). Não precisa de instalação nem de build.

## Ver no seu computador
Dentro desta pasta:

    python3 -m http.server 8000

Abra http://localhost:8000 no navegador. (Abrir o index.html com duplo clique não carrega a lista de obras.)

## Onde editar
- Textos fixos: `index.html`
- Obras (título, legenda, setor): `data/projects.json`
- Cores e tipografia: variáveis no início de `css/style.css`
- Fotos: `img/p<N>.jpg` (grande) e `img/t<N>.jpg` (miniatura)

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (ex.: `steeltec-site`) e envie estes arquivos.
2. Em Settings → Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. O endereço sai como `https://SEU-USUARIO.github.io/steeltec-site/`.
4. Quando houver domínio, configure-o em Settings → Pages → Custom domain.
