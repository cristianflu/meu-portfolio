import { Layout, ShoppingCart, Gauge, Wrench } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const services = [
  {
    icon: Layout,
    title: 'Sites institucionais',
    description:
      'Landing pages e sites de apresentação que comunicam sua marca com clareza e convertem visitantes.',
  },
  {
    icon: ShoppingCart,
    title: 'Lojas online',
    description:
      'E-commerces completos com catálogo, carrinho e pagamento integrado, prontos para vender.',
  },
  {
    icon: Gauge,
    title: 'Performance & SEO',
    description:
      'Otimização de velocidade, Core Web Vitals e boas práticas para você aparecer no Google.',
  },
  {
    icon: Wrench,
    title: 'Manutenção',
    description:
      'Suporte contínuo, atualizações e novas funcionalidades para o seu site sempre no ar.',
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <SectionHeading index="03" command="run servicos --list" title="O que eu ofereço" />

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {services.map((service) => (
            <div key={service.title} className="group bg-card p-8">
              <div className="mb-5 inline-flex rounded-md border border-primary/30 bg-primary/10 p-3">
                <service.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-mono text-lg font-medium">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
