import { CodeIcon, LayoutIcon, SparkleIcon, ToolIcon } from './icons'

import arduinoIcon from './assets/tecIcons/arduino.svg'
import cIcon from './assets/tecIcons/c.svg'
import cplusplusIcon from './assets/tecIcons/cplusplus.svg'
import css3Icon from './assets/tecIcons/css3.svg'
import dockerIcon from './assets/tecIcons/docker.svg'
import expoIcon from './assets/tecIcons/expo.svg'
import expressIcon from './assets/tecIcons/express.svg'
import gitIcon from './assets/tecIcons/git.svg'
import githubIcon from './assets/tecIcons/github.svg'
import goIcon from './assets/tecIcons/go.svg'
import gtkIcon from './assets/tecIcons/gtk.svg'
import html5Icon from './assets/tecIcons/html5.svg'
import javaIcon from './assets/tecIcons/java.svg'
import javascriptIcon from './assets/tecIcons/javascript.svg'
import linuxIcon from './assets/tecIcons/linux.svg'
import mysqlIcon from './assets/tecIcons/mysql.svg'
import nodejsIcon from './assets/tecIcons/nodejs.svg'
import phpIcon from './assets/tecIcons/php.svg'
import pythonIcon from './assets/tecIcons/python.svg'
import raylibIcon from './assets/tecIcons/raylib.png'
import reactNativeIcon from './assets/tecIcons/reactnative.svg'
import reactIcon from './assets/tecIcons/react.svg'
import sqliteIcon from './assets/tecIcons/sqlite.svg'
import typescriptIcon from './assets/tecIcons/typescript.svg'
import monitoraEduImg from './assets/projIcons/monitoraEdu.png'
import interaKidsImg from './assets/projIcons/interaKids.jpeg'
import chessImg from './assets/projIcons/chess.jpeg'
import chessPrint from './assets/prints/chess.png'
import interaKidsPrint1 from './assets/prints/printInteraKids-1.jpeg'
import interaKidsPrint2 from './assets/prints/printInteraKids-2.jpeg'
import monitoraEduPrint1 from './assets/prints/printMonitoraEdu-1.png'
import monitoraEduPrint2 from './assets/prints/printMonitoraEdu-2.png'
import monitoraEduPrint3 from './assets/prints/printMonitoraEdu-3.png'
import monitoraEduPrint4 from './assets/prints/printMonitoraEdu-4.png'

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
    prints: [monitoraEduPrint1, monitoraEduPrint2, monitoraEduPrint3, monitoraEduPrint4],
    readmeUrl: 'https://raw.githubusercontent.com/3DBMonitoraEdu/TCC/main/README.md',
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
    prints: [interaKidsPrint1, interaKidsPrint2],
    readmeUrl: 'https://raw.githubusercontent.com/vinn-ic/InteraKids/main/README.md',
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
    prints: [chessPrint],
    readmeUrl: 'https://raw.githubusercontent.com/vinn-ic/chess/main/README.md',
    imageClass: 'p3',
    demo: 'https://github.com/vinn-ic/chess.git',
    repo: 'https://github.com/vinn-ic/chess.git',
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Linguagens',
    icon: CodeIcon,
    skills: [
      { name: 'C', icon: cIcon },
      { name: 'C++', icon: cplusplusIcon },
      { name: 'TypeScript', icon: typescriptIcon },
      { name: 'JavaScript', icon: javascriptIcon },
      { name: 'Python', icon: pythonIcon },
      { name: 'Go', icon: goIcon },
      { name: 'Java', icon: javaIcon },
      { name: 'PHP', icon: phpIcon },
    ],
  },
  {
    title: 'Web',
    icon: LayoutIcon,
    skills: [
      { name: 'React', icon: reactIcon },
      { name: 'React Native', icon: reactNativeIcon },
      { name: 'Expo', icon: expoIcon },
      { name: 'HTML', icon: html5Icon },
      { name: 'CSS', icon: css3Icon },
      { name: 'Node.js', icon: nodejsIcon },
      { name: 'Express', icon: expressIcon },
    ],
  },
  {
    title: 'Ferramentas',
    icon: ToolIcon,
    skills: [
      { name: 'Git', icon: gitIcon },
      { name: 'GitHub', icon: githubIcon },
      { name: 'Linux', icon: linuxIcon },
      { name: 'MySQL', icon: mysqlIcon },
      { name: 'SQLite', icon: sqliteIcon },
      { name: 'Docker', icon: dockerIcon },
    ],
  },
  {
    title: 'Outros',
    icon: SparkleIcon,
    skills: [
      { name: 'GTK', icon: gtkIcon },
      { name: 'Raylib', icon: raylibIcon },
      { name: 'Arduino', icon: arduinoIcon },
    ],
  },
]
