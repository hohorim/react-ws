import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

type User = {
    id: number
    name: string
    email: string
    username: string
}

async function fetchUsers(): Promise<User[]> {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!res.ok) throw new Error('네트워크 오류')
    return res.json()
}

export function UsersPage() {
    const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
    })

    return (
        <Card>
            <CardHeader>
                <CardTitle>TanStack Query 예제</CardTitle>
                <CardDescription>
                    jsonplaceholder API에서 사용자 목록을 가져옵니다. {isFetching && '(refetching...)'}
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading && <p>불러오는 중...</p>}
                {isError && (
                    <div className="space-y-2">
                        <p className="text-destructive">에러: {(error as Error).message}</p>
                        <button
                            onClick={() => refetch()}
                            className="text-sm underline underline-offset-4"
                        >
                            다시 시도
                        </button>
                    </div>
                )}
                {data && (
                    <ul className="divide-y">
                        {data.map((u) => (
                            <li key={u.id} className="py-3">
                                <div className="font-medium">{u.name}</div>
                                <div className="text-sm text-muted-foreground">
                                    @{u.username} · {u.email}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    )
}
