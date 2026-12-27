import { CodeIcon, SparkleIcon, ArrowRightIcon } from '../data'
import { Link } from 'react-router-dom'


export default function About() {
  return (
    <section className="section page" id="sobre">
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
              Sou Vinicius Angelus, desenvolvedor de software com interesse em
              construir desde ferramentas de baixo nível até aplicações web completas.
              Gosto de entender como as coisas funcionam por dentro e transformar
              isso em projetos úteis e bem feitos.
            </p>
            <p>
              No meu GitHub você encontra projetos em C/C++ (jogos com Raylib,
              interfaces GTK no Linux), além de aplicações web com TypeScript e React.
              Atualmente também participo do desenvolvimento do MonitoraEdu, um TCC
              voltado ao gerenciamento de computadores em ambientes escolares.
            </p>

            <div className="about-highlights">
              <div className="about-highlight glass">
                <div className="about-highlight-icon">
                  <CodeIcon />
                </div>
                <div>
                  <h3>Do sistema ao produto</h3>
                  <p>Experiência com C/C++, web e integração entre diferentes camadas.</p>
                </div>
              </div>
              <div className="about-highlight glass">
                <div className="about-highlight-icon">
                  <SparkleIcon />
                </div>
                <div>
                  <h3>Aprendizado na prática</h3>
                  <p>Projetos reais para explorar linguagens, ferramentas e ideias.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-stats">
            <div className="stat-card glass">
              <span className="stat-value">20+</span>
              <span className="stat-label">Repositórios públicos no GitHub</span>
            </div>
            <div className="stat-card glass">
              <span className="stat-value">6+</span>
              <span className="stat-label">Linguagens e tecnologias</span>
            </div>
            <div className="stat-card glass">
              <span className="stat-value">10+</span>
              <span className="stat-label">Projetos criados</span>
            </div>
            <div className="stat-card glass">
              <span className="stat-value">1</span>
              <span className="stat-label">TCC em desenvolvimento</span>
            </div>
          <Link className="btn btn-primary" to="/projetos">
              Ver mais projetos
              <ArrowRightIcon />
          </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
