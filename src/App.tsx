import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './App.css'
import { NAV_LINKS, PROFILE, PROJECTS, SKILL_GROUPS } from './data'
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ExternalIcon,
  CertificateIcon,
  GitHubIcon,
  GraduationCapIcon,
  LanguageIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from './icons'
import reactLogo from './assets/tecIcons/react.svg'
import goLogo from './assets/tecIcons/go.svg'
import cppLogo from './assets/tecIcons/cplusplus.svg'
import arduinoLogo from './assets/tecIcons/arduino.svg'
import curriculoPdf from './assets/curriculo-vinicius-angelus.pdf'

type Project = (typeof PROJECTS)[number]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('#inicio')

  // Modal de projeto (prints + README)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [slide, setSlide] = useState(0)
  const [readme, setReadme] = useState('')
  const [readmeStatus, setReadmeStatus] = useState<'loading' | 'done' | 'error'>('loading')

  const openProject = (project: Project) => {
    setSelectedProject(project)
    setSlide(0)
    setReadme('')
    setReadmeStatus('loading')
  }

  const closeProject = () => setSelectedProject(null)

  useEffect(() => {
    if (!selectedProject) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject()
      if (e.key === 'ArrowRight') setSlide((s) => (s + 1) % selectedProject.prints.length)
      if (e.key === 'ArrowLeft') setSlide((s) => (s - 1 + selectedProject.prints.length) % selectedProject.prints.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedProject])

  useEffect(() => {
    if (!selectedProject) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [selectedProject])

  useEffect(() => {
    if (!selectedProject) return
    const controller = new AbortController()
    fetch(selectedProject.readmeUrl, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Erro ao carregar README')
        return res.text()
      })
      .then((text) => {
        setReadme(text)
        setReadmeStatus('done')
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setReadme('')
        setReadmeStatus('error')
      })
    return () => controller.abort()
  }, [selectedProject])

  // Animação de digitação na Hero (dispara quando a página é aberta)
  const line1 = 'Olá, eu sou'
  const line2 = PROFILE.name
  const line3 = PROFILE.role
  const reducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [typed1, setTyped1] = useState(() => (reducedMotion() ? line1 : ''))
  const [typed2, setTyped2] = useState(() => (reducedMotion() ? line2 : ''))
  const [typed3, setTyped3] = useState(() => (reducedMotion() ? line3 : ''))
  const [typingDone, setTypingDone] = useState(() => reducedMotion())

  useEffect(() => {
    if (reducedMotion()) return

    let i = 0
    let j = 0
    let k = 0
    const timers: number[] = []

    const type3 = () => {
      if (k <= line3.length) {
        setTyped3(line3.slice(0, k))
        k++
        timers.push(window.setTimeout(type3, 45))
      } else {
        setTypingDone(true)
      }
    }
    const type2 = () => {
      if (j <= line2.length) {
        setTyped2(line2.slice(0, j))
        j++
        timers.push(window.setTimeout(type2, 55))
      } else {
        timers.push(window.setTimeout(type3, 250))
      }
    }
    const type1 = () => {
      if (i <= line1.length) {
        setTyped1(line1.slice(0, i))
        i++
        timers.push(window.setTimeout(type1, 55))
      } else {
        timers.push(window.setTimeout(type2, 250))
      }
    }

    timers.push(window.setTimeout(type1, 300))
    return () => timers.forEach(clearTimeout)
  }, [line1, line2, line3])

  // Navbar com efeito ao rolar + seção ativa
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.slice(1))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const message = String(data.get('message') || '')
    const subject = encodeURIComponent(`Contato pelo portfólio - ${name}`)
    const body = encodeURIComponent(`Nome: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  const cursor = () => (
    <span className="typing-cursor active" aria-hidden="true">|</span>
  )

  return (
    <div className="app">
      {/* Fundo com blobs */}
      <div className="bg-blobs" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Navbar */}
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <a
            className="nav-logo"
            href="#inicio"
            onClick={(e) => { e.preventDefault(); scrollTo('#inicio') }}
          >
            <span>&lt;</span>{PROFILE.handle}<span>/&gt;</span>
          </a>

          <button
            className={`nav-toggle ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav id="nav-menu" className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${link.href === '#contato' ? 'nav-cta' : ''} ${activeSection === link.href ? 'active' : ''}`.trim()}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(link.href)
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* Início (Hero) */}
        <section className="hero page-home" id="inicio">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-badge glass">
                <span className="dot" />
                Disponível para novos projetos
              </p>

              <h1 className="hero-title" aria-label={`${line1} ${line2}`}>
                <span className="typing-line">
                  {typed1}
                  {typed1.length < line1.length && cursor()}
                </span>
                <span className="name typing-line">
                  {typed2}
                  {typed1.length >= line1.length && typed2.length < line2.length && cursor()}
                </span>
              </h1>

              <p className="hero-role" aria-label={line3}>
                {typed3}
                {typed2.length >= line2.length && !typingDone && cursor()}
                {typingDone && (
                  <span className="typing-cursor" aria-hidden="true">|</span>
                )}
              </p>

              <div className="hero-actions">
                <a
                  className="btn btn-primary"
                  href="#projetos"
                  onClick={(e) => { e.preventDefault(); scrollTo('#projetos') }}
                >
                  Ver projetos
                  <ArrowRightIcon />
                </a>
                <a
                  className="btn btn-outline"
                  href="#contato"
                  onClick={(e) => { e.preventDefault(); scrollTo('#contato') }}
                >
                  Entre em contato
                </a>
              </div>

              <div className="hero-socials">
                <a className="social-link" href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GitHubIcon />
                </a>
                <a className="social-link" href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <LinkedInIcon />
                </a>
                <a className="social-link" href={`mailto:${PROFILE.email}`} aria-label="Email">
                  <MailIcon />
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-card glass">
                <div className="hero-card-inner">
                  <div className="hero-avatar">
                    <img className="hero-avatar-img" src={PROFILE.avatar} alt={`Foto de ${PROFILE.name}`} />
                  </div>
                  <div className="hero-card-info">
                    <p className="name">{PROFILE.name}</p>
                    <p className="role">@{PROFILE.handle}</p>
                  </div>
                  <div className="hero-card-status">
                    <span className="dot" />
                    Aberto a oportunidades
                  </div>
                </div>
              </div>

              <div className="hero-float hero-float-1 glass">
                <span className="icon"><img src={reactLogo} width={50} alt="React" /></span>
                <span>React</span>
              </div>
              <div className="hero-float hero-float-2 glass">
                <span className="icon"><img src={goLogo} width={50} alt="Go" /></span>
                <span>Go</span>
              </div>
              <div className="hero-float hero-float-3 glass">
                <span className="icon"><img src={cppLogo} width={50} alt="C++" /></span>
                <span>C++</span>
              </div>
              <div className="hero-float hero-float-4 glass">
                <span className="icon"><img src={arduinoLogo} width={50} alt="Eletrônica" /></span>
                <span>Eletrônica</span>
              </div>
              
            </div>
          </div>

          <a
            className="hero-scroll"
            href="#sobre"
            onClick={(e) => { e.preventDefault(); scrollTo('#sobre') }}
            aria-label="Rolar para a seção Sobre"
          >
            <span className="mouse" />
            <span>Scroll</span>
          </a>
        </section>

        {/* Sobre */}
        <section className="section" id="sobre">
          <div className="container">
            <p className="section-label">Sobre mim</p>
            <h2 className="section-title">
              Um pouco sobre <span className="accent">quem eu sou</span>
            </h2>
            <p className="section-subtitle">
              Conheça minha trajetória, meus interesses e o que me motiva a criar.
            </p>

            <div className="about-grid">
              <div className="about-text">
                <p>
                 Estudou Desenvolvimento de Sistemas na ETEC Prof. Camargo Aranha, com experiência 
                 em projetos pessoais/profissionais utilizando Python, PHP, 
                 JavaScript (Node.js), Go, C++, usando Git/GitHub para gerenciamento de projetos.
                </p>
                <p>
                  No meu GitHub você encontra projetos em C/C++ (jogos com Raylib,
                  interfaces GTK no Linux), além de aplicações web com TypeScript e React.
                  também participei do desenvolvimento do <a className='project-link' href={'https://github.com/3DBMonitoraEdu/TCC'} target="_blank" rel="noreferrer"> MonitoraEdu</a>, um TCC
                  voltado ao gerenciamento de computadores em ambientes escolares.
                </p>

                <article className="about-card-f glass">
                  <div className="about-card-header">
                    <div className="about-card-icon"><GraduationCapIcon /></div>
                    <div>
                      <h3>Formação Acadêmica</h3>
                      <span className="about-card-meta">São Paulo · 2024 – 2026</span>
                    </div>
                  </div>
                  <p className="about-card-title">Ensino Médio Técnico em Desenvolvimento de Sistemas</p>
                  <p className="about-card-sub">ETEC Professor Camargo Aranha</p>
                  <div className="about-card-tags">
                    <span className="tag">HTML/CSS</span>
                    <span className="tag">JavaScript</span>
                    <span className="tag">Node.js</span>
                    <span className="tag">React.js</span>
                    <span className="tag">Java</span>
                    <span className="tag">Python</span>
                    <span className="tag">PHP / Laravel</span>
                    <span className="tag">MySQL</span>
                    <span className="tag">Git</span>
                    <span className="tag">Sistemas Embarcados</span>
                    <span className="tag">Design Gráfico</span>
                  </div>
                </article>
              </div>

              <div className="about-cards">
                <article className="about-card glass">
                  <div className="about-card-header">
                    <div className="about-card-icon"><CertificateIcon /></div>
                    <div>
                      <h3>Certificações e Cursos</h3>
                    </div>
                  </div>
                  <ul className="about-card-list">
                    <li>
                      <strong>Conceitos Básicos de Redes</strong>
                      <span>Cisco Networking Academy · 2026</span>
                    </li>
                    <li>
                      <strong>Administrando Banco de Dados</strong>
                      <span>Fundação Bradesco | Escola Virtual · 2026</span>
                    </li>
                  </ul>
                </article>

                <article className="about-card glass">
                  <div className="about-card-header">
                    <div className="about-card-icon"><LanguageIcon /></div>
                    <div>
                      <h3>Idiomas</h3>
                    </div>
                  </div>
                  <ul className="about-card-list">
                    <li>
                      <strong>Português</strong>
                      <span>Nativo</span>
                    </li>
                    <li>
                      <strong>Inglês</strong>
                      <span>Básico</span>
                    </li>
                  </ul>
                </article>
              </div>
            </div>

            <div className="about-actions">
              <a className="btn btn-primary" href={curriculoPdf} target="_blank" rel="noreferrer">
                Ver currículo
                <ExternalIcon />
              </a>
            </div>
          </div>
        </section>

        {/* Projetos */}
        <section className="section" id="projetos">
          <div className="container">
            <div className="projects-header">
              <div>
                <p className="section-label">Projetos</p>
                <h2 className="section-title">
                  Trabalhos <span className="accent">selecionados</span>
                </h2>
                <p className="section-subtitle">
                  Alguns projetos do meu GitHub que representam o que eu gosto de construir.
                </p>
              </div>
              <a className="btn btn-outline" href={PROFILE.github} target="_blank" rel="noreferrer">
                Ver GitHub
                <ExternalIcon />
              </a>
            </div>

            <div className="projects-grid">
              {PROJECTS.map((project) => (
                <article
                  className="project-card glass project-card-clickable"
                  key={project.title}
                  onClick={() => openProject(project)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openProject(project) } }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Abrir detalhes do projeto ${project.title}`}
                >
                  <div className="project-image">
                    <div className={`project-image-inner ${project.imageClass}`}>
                      <img className="project-logo" src={project.image} alt={`Logo do projeto ${project.title}`} />
                    </div>
                    <div className="project-image-overlay" />
                    <div className="project-open-hint">Clique para ver detalhes</div>
                  </div>
                  <div className="project-body">
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>{tag}</span>
                      ))}
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-links">
                      <a
                        className="project-link"
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Ver no GitHub <ExternalIcon />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* Habilidades */}
        <section className="section" id="habilidades">
          <div className="container">
            <p className="section-label">Habilidades</p>
            <h2 className="section-title">
              Tecnologias & <span className="accent">ferramentas</span>
            </h2>
            <p className="section-subtitle">
              Tecnologias que aparecem nos meus projetos e estudos.
            </p>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div className="skill-group glass" key={group.title}>
                  <div className="skill-group-header">
                    <div className="skill-group-icon"><group.icon /></div>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span className={`skill-tag ${skill.icon ? 'has-icon' : ''}`} key={skill.name}>
                        {skill.icon && <img className="skill-icon" src={skill.icon} alt="" aria-hidden="true" loading="lazy" />}
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section className="section" id="contato">
          <div className="container">
            <p className="section-label">Contato</p>
            <h2 className="section-title">
              Vamos <span className="accent">conversar?</span>
            </h2>
            <p className="section-subtitle">
              Tem um projeto em mente ou quer trocar uma ideia? Me encontre por aqui.
            </p>

            <div className="contact-grid">
              <div className="contact-info glass">
                <h3>Informações de contato</h3>
                <p>
                  O melhor lugar para ver meus projetos é o GitHub. Você também pode
                  me chamar por email ou pelas redes abaixo.
                </p>

                <div className="contact-items">
                  <div className="contact-item">
                    <div className="contact-item-icon">
                      <MailIcon />
                    </div>
                    <div>
                      <span className="label">Email</span>
                      <a className="value" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-item-icon">
                      <MapPinIcon />
                    </div>
                    <div>
                      <span className="label">Localização</span>
                      <span className="value">{PROFILE.location}</span>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-item-icon">
                      <GitHubIcon />
                    </div>
                    <div>
                      <span className="label">GitHub</span>
                      <a className="value" href={PROFILE.github} target="_blank" rel="noreferrer">github.com/{PROFILE.handle}</a>
                    </div>
                  </div>
                </div>

                <div className="contact-socials">
                  <a className="social-link" href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <GitHubIcon />
                  </a>
                  <a className="social-link" href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <LinkedInIcon />
                  </a>
                  <a className="social-link" href={`mailto:${PROFILE.email}`} aria-label="Email">
                    <MailIcon />
                  </a>
                </div>
              </div>

              <form className="contact-form glass" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="name">Nome</label>
                    <input id="name" name="name" type="text" placeholder="Seu nome" autoComplete="name" required />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" placeholder="seu@email.com" autoComplete="email" required />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="message">Mensagem</label>
                  <textarea id="message" name="message" placeholder="Como posso ajudar?" required />
                </div>
                <button type="submit" className="btn btn-primary form-submit">
                  Enviar mensagem
                  <ArrowRightIcon />
                </button>
                <p className="form-note">
                  * O botão abre seu aplicativo de email com a mensagem preenchida.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p className="footer-brand">
            © {new Date().getFullYear()} <strong>{PROFILE.name}</strong>. Feito com cuidado.
          </p>
          <div className="footer-links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <button
            className="footer-top"
            aria-label="Voltar ao topo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUpIcon />
          </button>
        </div>
      </footer>

      {selectedProject && (
        <div className="modal-backdrop" onClick={closeProject} role="dialog" aria-modal="true" aria-label={`Detalhes do projeto ${selectedProject.title}`}>
          <div className="modal glass" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-wrap">
                <img className="modal-project-logo" src={selectedProject.image} alt="" aria-hidden="true" />
                <div>
                  <p className="section-label">Projeto</p>
                  <h3 className="modal-title">{selectedProject.title}</h3>
                </div>
              </div>
              <div className="modal-header-actions">
                <a className="btn btn-outline modal-github" href={selectedProject.repo} target="_blank" rel="noreferrer">
                  GitHub <ExternalIcon />
                </a>
                <button className="modal-close" onClick={closeProject} aria-label="Fechar modal">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="modal-carousel">
              <div className="carousel-viewport">
                {selectedProject.prints.length > 0 ? (
                  <img
                    className="carousel-image"
                    src={selectedProject.prints[slide]}
                    alt={`Print ${slide + 1} do projeto ${selectedProject.title}`}
                  />
                ) : (
                  <div className="carousel-empty">Sem imagens disponíveis.</div>
                )}

                {selectedProject.prints.length > 1 && (
                  <>
                    <button
                      className="carousel-nav prev"
                      aria-label="Imagem anterior"
                      onClick={() => setSlide((s) => (s - 1 + selectedProject.prints.length) % selectedProject.prints.length)}
                    >
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                    </button>
                    <button
                      className="carousel-nav next"
                      aria-label="Próxima imagem"
                      onClick={() => setSlide((s) => (s + 1) % selectedProject.prints.length)}
                    >
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                  </>
                )}
              </div>

              {selectedProject.prints.length > 1 && (
                <div className="carousel-dots">
                  {selectedProject.prints.map((_: string, i: number) => (
                    <button
                      key={i}
                      className={`carousel-dot ${i === slide ? 'active' : ''}`}
                      aria-label={`Ir para imagem ${i + 1}`}
                      aria-pressed={i === slide}
                      onClick={() => setSlide(i)}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="modal-readme">
              <div className="modal-readme-header">
                <h4>README.md</h4>
                <span className="modal-readme-source">fonte: GitHub</span>
              </div>
              <div className="modal-readme-body">
                {readmeStatus === 'loading' && <p className="readme-status">Carregando README...</p>}
                {readmeStatus === 'error' && (
                  <p className="readme-status">
                    Não foi possível carregar o README.{' '}
                    <a className="project-link" href={selectedProject.repo} target="_blank" rel="noreferrer">Abrir no GitHub</a>
                  </p>
                )}
                {readmeStatus === 'done' && (
                  <div className="readme-markdown">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{readme}</ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
