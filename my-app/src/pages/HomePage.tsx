import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const items = [
    { title: 'React Router', desc: 'SPA 라우팅', to: '/counter' },
    { title: 'TanStack Query', desc: '서버 상태/캐싱', to: '/users' },
    { title: 'Zustand', desc: '클라이언트 상태', to: '/counter' },
    { title: 'RHF + Zod', desc: '폼 + 검증', to: '/login' },
]

export function HomePage() {
    return (
        <div className="space-y-6">
            <section>
                <h1 className="text-3xl font-bold tracking-tight">환영합니다 👋</h1>
                <p className="mt-2 text-muted-foreground">
                    상단 네비게이션에서 각 기능 예제를 확인해보세요.
                </p>
            </section>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((it) => (
                    <Card key={it.title}>
                        <CardHeader>
                            <CardTitle>{it.title}</CardTitle>
                            <CardDescription>{it.desc}</CardDescription>
                        </CardHeader>
                        <CardContent />
                    </Card>
                ))}
            </section>
        </div>
    )
}
