import { SectionHeading } from '@/components/section-heading'

const stack = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Tailwind CSS',
  'PostgreSQL',
  'Figma',
  'Vercel',
]

const stats = [
  { value: '30+', label: 'projetos entregues' },
  { value: '5 anos', label: 'de experiência' },
  { value: '100%', label: 'foco em performance' },
]

export function AboutSection() {
  return (
    <section id="sobre" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <SectionHeading index="02" command="cat sobre.md" title="Sobre mim" />

        <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-pretty leading-relaxed text-muted-foreground">
            <p>
              Sou desenvolvedor web e crio sites do zero — do planejamento e design
              à programação e ao deploy. Gosto de código limpo, interfaces objetivas
              e produtos que carregam rápido em qualquer dispositivo.
            </p>
            <p>
              Trabalho com empresas de todos os tamanhos, transformando ideias em
              experiências digitais que geram resultado. Cada projeto é tratado com
              atenção aos detalhes, acessibilidade e boas práticas de SEO.
            </p>

            <div className="pt-4">
              <p className="mb-3 font-mono text-sm text-foreground">
                <span className="text-primary">$</span> cat stack.txt
              </p>
              <ul className="flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-border bg-card px-3 py-1.5 font-mono text-sm text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-card p-6">
                <p className="font-mono text-3xl font-semibold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
