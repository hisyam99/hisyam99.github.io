import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_public')({
  component: PublicLayout,
})

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-5">
          <span className="font-display text-lg">Muhammad Hisyam Kamil</span>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted-foreground">
          &copy; Muhammad Hisyam Kamil
        </div>
      </footer>
    </div>
  )
}
