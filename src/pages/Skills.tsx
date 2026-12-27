import { SKILL_GROUPS } from '../data'

export default function Skills() {
  return (
    <section className="section page" id="habilidades">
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
                <div className="skill-group-icon">{group.icon}</div>
                <h3>{group.title}</h3>
              </div>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
