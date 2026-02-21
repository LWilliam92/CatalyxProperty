import type { ReactNode } from 'react'

export default function AppShell({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-white/10 bg-navy-900/40 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="text-sm font-semibold tracking-wide">
            <span className="text-white/90">Catalyx</span>{' '}
            <span className="text-accent-red">Property</span>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
    </div>
  )
}
