export default function ProjectsLoading() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-3 border-b border-border pb-6">
        <div className="h-3 w-20 animate-pulse rounded bg-border/60" />
        <div className="h-9 w-48 animate-pulse rounded bg-border/60" />
        <div className="h-4 w-80 animate-pulse rounded bg-border/60" />
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-80 animate-pulse rounded-2xl border border-border bg-card" />
        ))}
      </div>
    </section>
  )
}
