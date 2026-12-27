import { Link } from 'react-router-dom'
import { ArrowRightIcon, GitHubIcon, LinkedInIcon, MailIcon, PROFILE } from '../data'

export default function Home() {
  return (
    <section className="hero page-home" id="inicio">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-badge glass">
            <span className="dot" />
            Disponível para novos projetos
          </p>

          <h1 className="hero-title">
            Olá, eu sou
            <span className="name">{PROFILE.name}</span>
          </h1>

          <p className="hero-role">{PROFILE.role}</p>

          <p className="hero-description">
            Gosto de construir soluções que vão do baixo nível ao web:
            de ferramentas em C/C++ e jogos com Raylib a aplicações
            completas com React, TypeScript e Node.js.
          </p>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/projetos">
              Ver projetos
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
            <span className="icon"><img src="src/assets/react.svg" width={50}/></span>
            <span>react</span>
          </div>
          <div className="hero-float hero-float-2 glass">
            <span className="icon" >
              
          
            <img src="src/assets/go.svg" width={50}/>
          </span>
            <span>Go</span>
          </div>

          <div className="hero-float hero-float-3 glass">
            <span className="icon"><img src="src/assets/cplusplus.svg" width={50}/></span>
            <span>C++</span>
          </div>

          <div className="hero-float hero-float-4 glass">
            <span className="icon"><img src="src/assets/arduino.svg" width={50}/></span>
            <span>C++</span>
          </div>
            
        </div>
      </div>
    </section>
  )
}
