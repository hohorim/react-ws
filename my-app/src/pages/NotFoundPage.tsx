import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
    return (
        <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
            <h1 className="text-6xl font-bold">404</h1>
            <p className="text-muted-foreground">페이지를 찾을 수 없습니다.</p>
            <Button asChild>
                <Link to="/">홈으로</Link>
            </Button>
        </div>
    )
}
