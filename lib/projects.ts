export type Project = {
  title: string
  description: string
  image: string
  year: string
  tags: string[]
  url: string
}

// Substitua estes projetos de exemplo pelos seus sites reais.
export const projects: Project[] = [
  {
    title: 'Loja Aurora',
    description: 'E-commerce de moda com catálogo dinâmico e checkout otimizado.',
    image: '/projects/ecommerce.png',
    year: '2025',
    tags: ['Next.js', 'Stripe', 'Tailwind'],
    url: '#',
  },
  {
    title: 'Metrica Analytics',
    description: 'Painel SaaS de métricas em tempo real com visualização de dados.',
    image: '/projects/saas-dashboard.png',
    year: '2025',
    tags: ['React', 'Node.js', 'Charts'],
    url: '#',
  },
  {
    title: 'Cantina do Porto',
    description: 'Site institucional de restaurante com cardápio e reservas online.',
    image: '/projects/restaurant.png',
    year: '2024',
    tags: ['Next.js', 'CMS', 'SEO'],
    url: '#',
  },
  {
    title: 'Nimbus Startup',
    description: 'Landing page de captação para startup de tecnologia.',
    image: '/projects/startup-landing.png',
    year: '2024',
    tags: ['Next.js', 'Motion', 'Vercel'],
    url: '#',
  },
]
