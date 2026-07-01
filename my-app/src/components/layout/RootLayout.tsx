import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { chapters } from '@/practice/chapters'
import { Toaster } from '@/components/ui/sonner'

const navClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
    }`

// 상단 "Practice" 드롭다운 — 챕터 A~E 를 소메뉴로 펼침
function PracticeMenu() {
    const [open, setOpen] = useState(false)
    const { pathname } = useLocation()
    const active = pathname.startsWith('/practice') // 현재 practice 안이면 강조

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
            >
                Practice <span className="text-xs">▾</span>
            </button>

            {open && (
                <>
                    {/* 바깥 아무 데나 클릭하면 닫히도록 투명 백드롭 */}
                    <button
                        type="button"
                        aria-label="메뉴 닫기"
                        className="fixed inset-0 z-10 cursor-default"
                        onClick={() => setOpen(false)}
                    />
                    <div className="absolute right-0 z-20 mt-1 w-64 overflow-hidden rounded-md border bg-background shadow-md">
                        {chapters.map((c) => (
                            <NavLink
                                key={c.key}
                                to={`/practice/${c.key.toLowerCase()}`}
                                onClick={() => setOpen(false)} // 고르면 닫기
                                className={({ isActive }) =>
                                    `block px-3 py-2 text-sm transition-colors ${
                                        isActive
                                            ? 'bg-primary text-primary-foreground'
                                            : 'hover:bg-muted'
                                    }`
                                }
                            >
                                {c.title}
                            </NavLink>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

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
                        <PracticeMenu />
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
