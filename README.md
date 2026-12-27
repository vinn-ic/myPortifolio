# Portfólio — Vinicius Angelus

Site de portfólio pessoal feito com **React + TypeScript + Vite**, com visual moderno em tema escuro e efeito de **glassmorphism**.

## Visão geral

O site é dividido em páginas separadas (rotas com React Router):
- **Início** (`/`) — apresentação, avatar, links rápidos e CTA
- **Sobre** (`/sobre`) — texto de apresentação e destaques
- **Projetos** (`/projetos`) — cards com descrição, tags e link para o GitHub
- **Habilidades** (`/habilidades`) — grupos de tecnologias/ferramentas
- **Contato** (`/contato`) — informações de contato e formulário (abre o app de email via `mailto:`)

## Requisitos

- Node.js (recomendado: versão LTS recente)
- npm

## Como rodar

Instalar dependências (se necessário):

```bash
npm install
```

Ambiente de desenvolvimento:

```bash
npm run dev
```

Build de produção:

```bash
npm run build
```

Pré-visualizar o build:

```bash
npm run preview
```

## Estrutura do projeto

```text
.
├── index.html              # HTML base, título e metadados
├── public/                 # Arquivos públicos (favicon etc.)
├── src/
│   ├── main.tsx            # Ponto de entrada do React (BrowserRouter)
│   ├── App.tsx             # Layout (navbar, rotas, footer)
│   ├── data.tsx            # Dados compartilhados (perfil, projetos, skills, ícones)
│   ├── pages/
│   │   ├── Home.tsx        # Página inicial (/)
│   │   ├── About.tsx       # Página Sobre (/sobre)
│   │   ├── Projects.tsx    # Página Projetos (/projetos)
│   │   ├── Skills.tsx      # Página Habilidades (/habilidades)
│   │   └── Contact.tsx     # Página Contato (/contato)
│   ├── App.css             # Estilos das seções/componentes
│   ├── index.css           # Estilos globais, variáveis de cor e utilitários
│   └── assets/             # Assets locais (se precisar)
├── package.json
└── vite.config.ts
```

## Onde editar as informações

### 1) Dados pessoais (nome, links, avatar, email)

Edite o objeto `PROFILE` em `src/data.tsx`:

```ts
export const PROFILE = {
  name: 'Vinicius Angelus',
  handle: 'vinn-ic',
  role: 'Desenvolvedor de Software',
  avatar: 'https://avatars.githubusercontent.com/u/180472309?v=4',
  github: 'https://github.com/vinn-ic',
  linkedin: 'https://www.linkedin.com/', // coloque seu LinkedIn aqui
  email: 'seuemail@exemplo.com', // coloque seu email aqui
  location: 'Brasil',
}
```

O que cada campo afeta:
- `name`: nome exibido no hero, card, footer e mensagens
- `handle`: texto do logo no topo (`<vinn-ic />`)
- `role`: cargo/título no hero e no card
- `avatar`: URL da imagem do avatar (pode ser do GitHub ou uma imagem local)
- `github` / `linkedin`: links dos botões e rodapé
- `email`: links de email e destino do formulário de contato
- `location`: localização exibida na seção de contato

### 2) Textos de cada página

Os textos ficam nos arquivos de cada página:
- `src/pages/Home.tsx` — apresentação principal (hero)
- `src/pages/About.tsx` — texto "Sobre mim" e cards de destaque
- `src/pages/Projects.tsx` — título/subtítulo da página de projetos
- `src/pages/Skills.tsx` — título/subtítulo da página de habilidades
- `src/pages/Contact.tsx` — textos e formulário de contato

### 3) Projetos

Edite a lista `PROJECTS` em `src/data.tsx`:

```ts
export const PROJECTS = [
  {
    title: 'Nome do Projeto',
    description: 'Descrição curta do projeto.',
    tags: ['Tecnologia 1', 'Tecnologia 2'],
    imageClass: 'p1', // p1, p2 ou p3 (gradiente do card)
    demo: 'https://...',
    repo: 'https://github.com/...',
  },
]
```

Dicas:
- Para **adicionar** um projeto, copie um item do array e ajuste os campos.
- Para **remover**, apague o item.
- `imageClass` controla o gradiente da imagem do card (`p1`, `p2`, `p3` estão definidos em `src/App.css`).
- O botão do card aponta para `repo` (“Ver no GitHub”).

### 4) Habilidades

Edite a lista `SKILL_GROUPS` em `src/data.tsx`:

```ts
export const SKILL_GROUPS = [
  {
    title: 'Linguagens',
    icon: <CodeIcon />,
    skills: ['C', 'C++', 'TypeScript'],
  },
]
```

- Adicione/remova grupos ou itens dentro de `skills`.
- Ícones disponíveis no arquivo: `CodeIcon`, `LayoutIcon`, `ToolIcon`, `SparkleIcon`.

### 5) Navegação / rotas

Os links do menu estão em `NAV_LINKS` (em `src/data.tsx`) e as rotas em `src/App.tsx`.

Para adicionar uma nova página:
1. Crie o arquivo em `src/pages/NovaPagina.tsx`
2. Adicione a rota em `src/App.tsx` (`<Route path="/nova" element={<NovaPagina />} />`)
3. Adicione o link em `NAV_LINKS` em `src/data.tsx`

## Personalização visual

### Cores e tema

As cores principais ficam em `src/index.css` dentro de `:root`:

```css
:root {
  --bg: #0b0b14;
  --text: #f2f2f5;
  --accent: #8b5cf6;
  --accent-2: #22d3ee;
  --glass: rgba(255, 255, 255, 0.06);
  /* ... */
}
```

Ajuste essas variáveis para mudar a paleta do site inteiro.

### Estilos dos componentes

Os estilos das seções (navbar, hero, cards, formulário, responsividade) estão em `src/App.css`.

## Trocar o avatar por imagem local (opcional)

1. Coloque a imagem em `src/assets/` (ex.: `src/assets/avatar.jpg`).
2. Importe no `src/data.tsx`:

```ts
import avatar from './assets/avatar.jpg'
```

3. Use no `PROFILE` em `src/data.tsx`:

```ts
avatar: avatar,
```

## Formulário de contato

O formulário não envia para um backend. Ao clicar em **Enviar mensagem**, ele monta um `mailto:` com nome, email e mensagem e abre o aplicativo de email padrão.

Para alterar o destino, edite `PROFILE.email` em `src/data.tsx`.

## Título e SEO básico

Edite `index.html`:
- `<title>...</title>`
- `<meta name="description" ... />`
- atributo `lang` da tag `<html>` (atualmente `pt-BR`)

## Deploy

Como é um projeto Vite estático após o build, pode ser publicado em serviços como:
- GitHub Pages
- Vercel
- Netlify

Comando de build:

```bash
npm run build
```

Saída gerada em `dist/`.

> **Nota (importante):** como o site usa rotas no frontend (`BrowserRouter`), configure o host para redirecionar rotas desconhecidas para `index.html` (fallback de SPA). Na Vercel isso costuma funcionar automaticamente; no Netlify/GitHub Pages pode ser necessário configurar redirect/rewrite.

## Checklist rápido de manutenção

- [ ] Atualizar `PROFILE` (nome, links, email)
- [ ] Revisar textos do Hero/Sobre
- [ ] Atualizar lista `PROJECTS`
- [ ] Atualizar lista `SKILL_GROUPS`
- [ ] Conferir título/descrição no `index.html`
- [ ] Rodar `npm run build` antes de publicar
