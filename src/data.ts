import { CodeIcon, LayoutIcon, SparkleIcon, ToolIcon } from './icons'
import monitoraEduImg from './assets/projImgs/monitoraEdu.png'
import interaKidsImg from './assets/projImgs/interaKids.jpeg'
import chessImg from './assets/projImgs/chess.jpeg'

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
    image: monitoraEduImg,
    imageClass: 'p1',
    demo: 'https://github.com/3DBMonitoraEdu/TCC/blob/main/diagrama-camadas.png',
    repo: 'https://github.com/3DBMonitoraEdu/TCC',
  },
  {
    title: 'InteraKids',
    description:
      'InteraKids é um aplicativo feito para crianças em fase de alfabetização. Ele associa imagens de animais a áudios em português, inglês e ao som do próprio animal. A ideia é aprender brincando, com toques na tela e estímulos sonoros.',
    tags: ['C', 'GTK', 'Linux', 'X11'],
    image: interaKidsImg,
    imageClass: 'p2',
    demo: 'https://github.com/vinn-ic/InteraKids.git',
    repo: 'https://github.com/vinn-ic/InteraKids.git',
  },
  {
    title: 'Chess',
    description:
      'Um jogo de xadrez completo feito em C++ usando a biblioteca Raylib. O projeto implementa a maioria das regras oficiais do xadrez, com uma interface simples e jogabilidade fluida.',
    tags: ['C++', 'Raylib', 'Game Dev', 'Chess'],
    image: chessImg,
    imageClass: 'p3',
    demo: 'https://github.com/vinn-ic/chess.git',
    repo: 'https://github.com/vinn-ic/chess.git',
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
