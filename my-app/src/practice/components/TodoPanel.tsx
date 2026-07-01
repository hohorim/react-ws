// 레슨 카드 하단에 붙는 "과제" 패널 — 과제 설명 + 점진적 힌트 + 완료/책갈피.
// 완료/책갈피 상태는 부모(PracticeLayout)가 localStorage 로 들고 있고 props 로 내려줌.
import { todoFor } from '@/practice/chapters/todos'
import { btn } from '@/practice/chapters/shared'
import { HintBox } from './HintBox'

type Props = {
    lessonId: string
    done: boolean
    onToggleDone: () => void
    bookmarked: boolean
    onBookmark: () => void
}

export function TodoPanel({ lessonId, done, onToggleDone, bookmarked, onBookmark }: Props) {
    const todo = todoFor(lessonId)
    if (!todo) return null

    return (
        <div className="mt-3 rounded-md border border-dashed p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-sm font-medium">
                    {todo.kind === 'observe' ? '👀 관찰 과제' : '📝 과제'}
                </span>
                <div className="flex items-center gap-2 text-sm">
                    <button className={btn} onClick={onBookmark} title="이 레슨에 책갈피 꽂기">
                        {bookmarked ? '🔖 책갈피됨' : '🏷️ 책갈피'}
                    </button>
                    <label className="flex cursor-pointer items-center gap-1">
                        <input type="checkbox" checked={done} onChange={onToggleDone} />
                        완료
                    </label>
                </div>
            </div>

            <p className="mb-2 text-sm text-muted-foreground">{todo.task}</p>

            <HintBox hints={todo.hints} />
        </div>
    )
}
