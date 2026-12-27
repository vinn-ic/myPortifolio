# Portfólio — Vinicius Angelus dos Santos

Site de portfólio pessoal em **página única com scroll** (single-page), feito com **React + TypeScript + Vite**, visual moderno em tema escuro e efeito de **glassmorphism**.

## Visão geral

Todas as seções ficam na mesma página e o menu navega por scroll suave:
- **Início** (`#inicio`) — apresentação com animação de digitação, avatar, ícones flutuantes e CTA
- **Sobre** (`#sobre`) — texto de apresentação, destaques e números
- **Projetos** (`#projetos`) — cards com descrição, tags e link para o GitHub
- **Habilidades** (`#habilidades`) — grupos de tecnologias/ferramentas
- **Contato** (`#contato`) — informações de contato e formulário (abre o app de email via `mailto:`)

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

## Fluxo de branches com agente de IA

Este repositório usa **2 branches**:

| Branch | Função |
| --- | --- |
| `main` | Versão estável/publicada. **Nunca** recebe commits diretos do agente. |
| `ai/single-page-scroll` | Branch de trabalho onde o agente faz alterações para revisão. |

Fluxo recomendado:

```bash
# 1. Sempre criar a branch de trabalho a partir de main atualizada
git checkout main
git pull
git checkout -b ai/single-page-scroll

# 2. Agente faz as alterações e valida (build/lint)
npm run build

# 3. Agente commita e envia apenas a branch de trabalho
git add .
git commit -m "descrição da alteração"
git push -u origin ai/single-page-scroll

# 4. Você revisa no GitHub (compare/PR) e faz merge na main apenas se aprovar
```

Se o agente precisar de uma nova tarefa, crie uma nova branch a partir de `main` (ex.: `ai/nova-tarefa`), mantendo `main` sempre limpa até o merge.

## Estrutura do projeto

```text
.
├── index.html              # HTML base, título e metadados
├── public/                 # Arquivos públicos (favicon etc.)
├── src/
│   ├── main.tsx            # Ponto de entrada do React
│   ├── App.tsx             # Página única (navbar, seções, footer, animação)
│   ├── data.ts             # Dados (perfil, navegação, projetos, skills)
│   ├── icons.tsx           # Componentes de ícones SVG
│   ├── App.css             # Estilos das seções/componentes
│   ├── index.css           # Estilos globais, variáveis de cor e utilitários
│   └── assets/             # Imagens/SVGs locais importados no código
├── package.json
└── vite.config.ts
```

## Onde editar as informações

### 1) Dados pessoais (nome, links, avatar, email)

Edite o objeto `PROFILE` em `src/data.ts`:

```ts
export const PROFILE = {
  name: 'Vinicius Angelus dos Santos',
  handle: 'Vinicius Angelus',
  role: 'Desenvolvedor de Software',
  avatar: 'https://avatars.githubusercontent.com/u/180472309?v=4',
  github: 'https://github.com/vinn-ic',
  linkedin: 'https://www.linkedin.com/in/vinicius-angelus-739b42376/',
  email: 'viniciusangelus30@gmail.com',
  location: 'Brasil',
}
```

O que cada campo afeta:
- `name`: usado na animação de digitação, card, footer e mensagens
- `handle`: texto do logo no topo (`<Vinicius Angelus />`)
- `role`: terceira linha da animação de digitação
- `avatar`: URL da imagem do avatar (pode ser do GitHub ou uma imagem local)
- `github` / `linkedin`: links dos botões e rodapé
- `email`: links de email e destino do formulário de contato
- `location`: localização exibida na seção de contato

### 2) Textos das seções

Todos os textos estão em `src/App.tsx`, organizados por comentários:
- `/* Início (Hero) */`
- `/* Sobre */`
- `/* Projetos */`
- `/* Habilidades */`
- `/* Contato */`

### 3) Animação de digitação

A animação da Hero (linhas `Olá, eu sou` / nome / cargo) está no `useEffect` no topo de `src/App.tsx`.
Os tempos são controlados por `window.setTimeout` (`300`, `55`, `45`, `250`).
Se o usuário tiver `prefers-reduced-motion: reduce`, o texto aparece completo sem animação.

### 4) Projetos

Edite a lista `PROJECTS` em `src/data.ts`:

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
- `imageClass` controla o gradiente da imagem do card (`p1`, `p2`, `p3` em `src/App.css`).
- O botão do card aponta para `repo` (“Ver no GitHub”).

### 5) Habilidades

Edite a lista `SKILL_GROUPS` em `src/data.ts`:

```ts
export const SKILL_GROUPS = [
  {
    title: 'Linguagens',
    icon: CodeIcon, // componente de ícone importado de src/icons.tsx
    skills: ['C', 'C++', 'TypeScript'],
  },
]
```

- Adicione/remova grupos ou itens dentro de `skills`.
- Ícones disponíveis em `src/icons.tsx`: `CodeIcon`, `LayoutIcon`, `ToolIcon`, `SparkleIcon`.

### 6) Menu / âncoras

Os links do menu estão em `NAV_LINKS` em `src/data.ts` e apontam para os `id` das seções em `src/App.tsx` (`#inicio`, `#sobre`, `#projetos`, `#habilidades`, `#contato`).

## Personalização visual

### Cores e tema

Variáveis principais em `src/index.css` (`:root`):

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

### Estilos dos componentes

Navbar, hero, cards, animação, formulário e responsividade: `src/App.css`.

## Assets (imagens e SVGs)

- `src/assets/`: coloque imagens/SVGs usados no código e importe:
  ```ts
  import reactLogo from './assets/react.svg'
  ```
- `public/`: arquivos estáticos servidos por caminho fixo (ex.: `/favicon.svg`).

## Trocar o avatar por imagem local (opcional)

1. Coloque a imagem em `src/assets/` (ex.: `src/assets/avatar.jpg`).
2. Importe no `src/data.ts`:
   ```ts
   import avatar from './assets/avatar.jpg'
   ```
3. Use no `PROFILE` em `src/data.ts`:
   ```ts
   avatar: avatar,
   ```

## Formulário de contato

Não há backend. Ao clicar em **Enviar mensagem**, o formulário monta um `mailto:` com nome, email e mensagem e abre o aplicativo de email padrão. Para alterar o destino, edite `PROFILE.email` em `src/data.ts`.

## Título e SEO básico

Edite `index.html`:
- `<title>...</title>`
- `<meta name="description" ... />`
- atributo `lang` da tag `<html>` (`pt-BR`)

## Deploy

Projeto estático após o build (saída em `dist/`). Pode ser publicado em GitHub Pages, Vercel ou Netlify sem configuração extra de rotas (não usa React Router).

## Checklist rápido de manutenção

- [ ] Atualizar `PROFILE` em `src/data.ts` (nome, links, email)
- [ ] Revisar textos das seções em `src/App.tsx`
- [ ] Atualizar `PROJECTS` e `SKILL_GROUPS` em `src/data.ts`
- [ ] Conferir título/descrição no `index.html`
- [ ] Rodar `npm run build` antes de fazer commit/merge
