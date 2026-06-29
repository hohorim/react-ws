import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useCounterStore } from '@/stores/counter'

export function CounterPage() {
    const { count, increment, decrement, reset } = useCounterStore()

    return (
        <Card className="max-w-md">
            <CardHeader>
                <CardTitle>Zustand Counter</CardTitle>
                <CardDescription>전역 클라이언트 상태 예제</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="text-5xl font-bold tabular-nums">{count}</div>
                <div className="flex gap-2">
                    <Button onClick={increment}>+1</Button>
                    <Button variant="secondary" onClick={decrement}>
                        -1
                    </Button>
                    <Button variant="outline" onClick={reset}>
                        Reset
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
