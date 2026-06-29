import { Link, NavLink, Outlet } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'

const navClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
    }`

export function RootLayout() {
    return (
        <div className="min-h-svh flex flex-col bg-background text-foreground">
            <header className="border-b">
                <div className="container mx-auto flex items-center justify-between px-4 py-3">
                    <Link to="/" className="text-lg font-semibold">
                        my-app
                    </Link>
                    <nav className="flex items-center gap-1">
                        <NavLink to="/" end className={navClass}>
                            Home
                        </NavLink>
                        <NavLink to="/counter" className={navClass}>
                            Counter
                        </NavLink>
                        <NavLink to="/users" className={navClass}>
                            Users
                        </NavLink>
                        <NavLink to="/login" className={navClass}>
                            Login
                        </NavLink>
                        <NavLink to="/practice" className={navClass}>
                            Practice
                        </NavLink>
                    </nav>
                </div>
            </header>

            <main className="container mx-auto flex-1 px-4 py-8">
                <Outlet />
            </main>

            <footer className="border-t">
                <div className="container mx-auto px-4 py-4 text-sm text-muted-foreground">
                    React + Vite + TS · Router · Query · Zustand · RHF + Zod · Tailwind · shadcn/ui
                </div>
            </footer>

            <Toaster richColors position="top-right" />
        </div>
    )
}
