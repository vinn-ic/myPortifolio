import { ArrowRightIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon, PROFILE } from '../data'

export default function Contact() {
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

  return (
    <section className="section page" id="contato">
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
  )
}
