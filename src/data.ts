import { CodeIcon, LayoutIcon, SparkleIcon, ToolIcon } from './icons'

/* ---------- Dados (edite aqui) ---------- */
export const PROFILE = {
  name: 'Vinicius Angelus dos Santos',
  handle: 'Vinicius Angelus',
  role: 'Desenvolvedor de Software',
  avatar: 'https://avatars.githubusercontent.com/u/180472309?v=4',
  github: 'https://github.com/vinn-ic',
  linkedin: 'https://www.linkedin.com/in/vinicius-angelus-739b42376/', // coloque seu LinkedIn aqui
  email: 'viniciusangelus30@gmail.com', // coloque seu email aqui
  location: 'São Paulo',
}

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Contato', href: '#contato' },
]

export const PROJECTS = [
  {
    title: 'MonitoraEdu (TCC)',
    description:
      'Plataforma multiplataforma para gerenciamento de computadores em ambientes escolares. Conta com agente em Go (Windows Service/systemd), backend em Express.js + SQLite e frontend em React + TypeScript.',
    tags: ['TypeScript', 'React', 'Go', 'Express', 'SQLite'],
    imageClass: 'p1',
    demo: 'https://github.com/3DBMonitoraEdu/TCC',
    repo: 'https://github.com/3DBMonitoraEdu/TCC',
  },
  {
    title: 'xinput-GUi',
    description:
      'Interface gráfica em C com GTK para manipulação de dispositivos de entrada X11 no Linux. Facilita configurações que normalmente exigem comandos no terminal.',
    tags: ['C', 'GTK', 'Linux', 'X11'],
    imageClass: 'p2',
    demo: 'https://github.com/vinn-ic/xinput-GUi',
    repo: 'https://github.com/vinn-ic/xinput-GUi',
  },
  {
    title: 'Geometry Vibes',
    description:
      'Jogo com geração infinita de mapa, construído em C++ usando Raylib. Foco em gameplay fluido e mecânicas simples com desafio progressivo.',
    tags: ['C++', 'Raylib', 'Game Dev'],
    imageClass: 'p3',
    demo: 'https://github.com/vinn-ic/geometry-vibes',
    repo: 'https://github.com/vinn-ic/geometry-vibes',
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Linguagens',
    icon: CodeIcon,
    skills: ['C', 'C++', 'TypeScript', 'JavaScript', 'Python', 'Go'],
  },
  {
    title: 'Web',
    icon: LayoutIcon,
    skills: ['React', 'HTML', 'CSS', 'Node.js', 'Express', 'APIs REST'],
  },
  {
    title: 'Ferramentas',
    icon: ToolIcon,
    skills: ['Git', 'GitHub', 'Linux', 'SQLite', 'VS Code', 'Docker'],
  },
  {
    title: 'Outros',
    icon: SparkleIcon,
    skills: ['GTK', 'Raylib', 'Sistemas embarcados', 'UI/UX'],
  },
]
