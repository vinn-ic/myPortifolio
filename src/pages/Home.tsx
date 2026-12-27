import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon, GitHubIcon, LinkedInIcon, MailIcon, PROFILE } from '../data'
import reactLogo from '../assets/react.svg'
import goLogo from '../assets/go.svg'
import cppLogo from '../assets/cplusplus.svg'

export default function Home() {
  const line1 = 'Olá, eu sou'
  const line2 = PROFILE.name
  const line3 = PROFILE.role

  const [t1, setT1] = useState('')
  const [t2, setT2] = useState('')
  const [t3, setT3] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setT1(line1)
      setT2(line2)
      setT3(line3)
      setDone(true)
      return
    }

    let i = 0
    let j = 0
    let k = 0
    const timers: number[] = []

    const type3 = () => {
      if (k <= line3.length) {
        setT3(line3.slice(0, k))
        k++
        timers.push(window.setTimeout(type3, 45))
      } else {
        setDone(true)
      }
    }

    const type2 = () => {
      if (j <= line2.length) {
        setT2(line2.slice(0, j))
        j++
        timers.push(window.setTimeout(type2, 55))
      } else {
        timers.push(window.setTimeout(type3, 250))
      }
    }

    const type1 = () => {
      if (i <= line1.length) {
        setT1(line1.slice(0, i))
        i++
        timers.push(window.setTimeout(type1, 55))
      } else {
        timers.push(window.setTimeout(type2, 250))
      }
    }

    timers.push(window.setTimeout(type1, 300))

    return () => timers.forEach(clearTimeout)
  }, [line1, line2, line3])

  const cursor = (active: boolean) => (
    <span className={`typing-cursor ${active ? 'active' : ''}`} aria-hidden="true">|</span>
  )

  return (
    <section className="hero page-home" id="inicio">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-badge glass">
            <span className="dot" />
            Disponível para novos projetos
          </p>

          <h1 className="hero-title" aria-label={`${line1} ${line2}`}>
            <span className="typing-line">
              {t1}
              {t1.length < line1.length && cursor(true)}
            </span>
            <span className="name typing-line">
              {t2}
              {t1.length >= line1.length && t2.length < line2.length && cursor(true)}
            </span>
          </h1>

          <p className="hero-role" aria-label={line3}>
            {t3}
            {t2.length >= line2.length && !done && cursor(true)}
            {done && cursor(false)}
          </p>


          <div className="hero-actions">
            <Link className="btn btn-primary" to="/sobre">
              Ver Sobre
              <ArrowRightIcon />
            </Link>
            <Link className="btn btn-outline" to="/contato">
              Entre em contato
            </Link>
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
            <span className="icon"><img src="src/assets/arduino.svg" width={50}/></span>
            <span>Eletronica</span>
          </div>
        </div>
      </div>
    </section>
  )
}
