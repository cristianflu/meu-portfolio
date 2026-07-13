export function SectionHeading({
  index,
  command,
  title,
}: {
  index: string
  command: string
  title: string
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-mono text-sm text-muted-foreground">
        <span className="text-primary">{index}</span>
        <span className="mx-2 text-border">—</span>
        <span className="text-primary">$</span> {command}
      </p>
      <h2 className="text-balance font-mono text-3xl font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
    </div>
  )
}
