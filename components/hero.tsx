import { ArrowUpRight, Code2, Zap, Accessibility, Palette } from 'lucide-react'

const skills = [
  { icon: Code2, label: 'DESENVOLVER' },
  { icon: Palette, label: 'DESIGN' },
  { icon: Zap, label: 'OTIMIZAR' },
  { icon: Accessibility, label: 'ACESSÍVEL' },
]

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden">
      {/* grade de fundo */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-36 md:pt-44">
        <p className="mb-6 font-mono text-sm text-muted-foreground">
          <span className="text-primary">$</span> whoami
        </p>

        <h1 className="max-w-3xl text-balance font-mono text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          Eu construo websites
          <br />
          <span className="text-primary">rápidos</span> e sob medida.
        </h1>

        <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Desenvolvedor web focado em criar experiências digitais performáticas,
          acessíveis e bonitas — do primeiro pixel ao deploy na Vercel.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#projetos"
            className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-mono text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            ver projetos
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            entrar em contato
          </a>
        </div>

        <p className="mt-10 font-mono text-sm text-primary">
          {'>'} _ construindo para a web
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-primary" />
        </p>

        <div className="mt-16 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill.label}
              className="flex flex-col items-center gap-2 bg-card px-4 py-6"
            >
              <skill.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="font-mono text-xs tracking-widest text-muted-foreground">
                {skill.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
