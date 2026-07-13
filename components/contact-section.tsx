'use client'

import { useState } from 'react'
import { Check, Mail } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" />
    </svg>
  )
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

const socials = [
  { icon: Mail, label: 'ola@seudominio.com', href: 'mailto:ola@seudominio.com' },
  { icon: GithubIcon, label: 'github.com/seu-user', href: '#' },
  { icon: LinkedinIcon, label: 'linkedin.com/in/seu-user', href: '#' },
]

export function ContactSection() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const nome = String(data.get('nome') ?? '')
    const email = String(data.get('email') ?? '')
    const mensagem = String(data.get('mensagem') ?? '')
    // Abre o cliente de e-mail com a mensagem preenchida.
    const subject = encodeURIComponent(`Contato do portfólio — ${nome}`)
    const body = encodeURIComponent(`${mensagem}\n\n— ${nome} (${email})`)
    window.location.href = `mailto:ola@seudominio.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contato" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <SectionHeading index="04" command="./enviar-mensagem" title="Vamos trabalhar juntos" />

        <div className="mt-12 grid gap-12 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
              Tem um projeto em mente ou só quer dizer olá? Preencha o formulário
              ou me encontre nos canais abaixo. Respondo em até 24 horas.
            </p>

            <ul className="mt-8 space-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-flex items-center gap-3 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    <social.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="nome" className="font-mono text-sm text-muted-foreground">
                nome
              </label>
              <input
                id="nome"
                name="nome"
                required
                className="rounded-md border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                placeholder="Seu nome"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-mono text-sm text-muted-foreground">
                email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="rounded-md border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                placeholder="voce@email.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="mensagem" className="font-mono text-sm text-muted-foreground">
                mensagem
              </label>
              <textarea
                id="mensagem"
                name="mensagem"
                required
                rows={4}
                className="resize-none rounded-md border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                placeholder="Conte um pouco sobre o seu projeto..."
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {sent ? (
                <>
                  <Check className="h-4 w-4" /> mensagem preparada
                </>
              ) : (
                'enviar mensagem'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
