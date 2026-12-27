import { ExternalIcon, PROFILE, PROJECTS, ArrowRightIcon } from '../data'
import { Link } from 'react-router-dom'


export default function Projects() {
  return (
    <section className="section page" id="projetos">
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
            <article className="project-card glass" key={project.title}>
              <div className="project-image">
                <div className={`project-image-inner ${project.imageClass}`}>
                  <span>{'</>'}</span>
                </div>
                <div className="project-image-overlay" />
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
                  <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">
                    Ver no GitHub <ExternalIcon />
                  </a>
                </div>
              </div>
            </article>
          ))}
           <Link className="btn btn-primary" to="/habilidades">
              Ver habilidades
              <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  )
}
