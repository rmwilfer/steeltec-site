# STEELTEC – site institucional

Site estático em HTML, CSS e JavaScript, sem build. Publicado pelo GitHub Pages.

## Páginas
- `index.html` – Início (apresentação de fotos, números, setores, projetos em destaque, clientes)
- `empresa.html` – A STEELTEC (quem somos, direção técnica, vantagens do aço, diferenciais)
- `atuacao.html` – Atuação (etapas, sistemas estruturais, capacidade técnica, entregáveis e normas)
- `projetos.html` – Projetos (filtro por setor e visualizador de fotos)
- `contato.html` – Contato (dados e formulário que abre o e-mail)

## Ver no computador
Dentro desta pasta: `python3 -m http.server 8000` e abra http://localhost:8000.

## Onde editar
- Obras (título, legenda, setor): `data/projects.json`
- Cores e fontes: variáveis no início de `css/style.css`
- Fotos: `img/p<N>.jpg` (ampliada), `img/t<N>.jpg` (miniatura), `img/h<N>.jpg` (fundo de tela cheia)
- Link para um setor: `projetos.html#setor-<N>` (N = posição do setor em `projects.json`, começando em 0)
