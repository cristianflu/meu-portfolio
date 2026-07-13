import { Terminal } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <a href="#topo" className="flex items-center gap-2 font-mono text-sm">
          <Terminal className="h-4 w-4 text-primary" aria-hidden="true" />
          dev.portfolio
        </a>
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} — feito com Next.js na Vercel
        </p>
      </div>
    </footer>
  )
}
