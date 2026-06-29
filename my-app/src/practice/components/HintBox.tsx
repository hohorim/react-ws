// 힌트를 한 단계씩 펼쳐 보여줌 — 정답이 바로 안 보이게.
// [힌트 보기] → [다음 힌트] → ... → 마지막은 "정답".
import { useState } from 'react'
import { btn } from '@/practice/chapters/shared'

export function HintBox({ hints }: { hints: string[] }) {
    const [shown, setShown] = useState(0) // 지금까지 펼친 힌트 개수
    if (hints.length === 0) return null

    return (
        <div className="space-y-1 text-sm">
            {shown === 0 ? (
                <button className={btn} onClick={() => setShown(1)}>
                    💡 힌트 보기
                </button>
            ) : (
                <ol className="ml-4 list-decimal space-y-1">
                    {hints.slice(0, shown).map((h, i) => {
                        const isAnswer = i === hints.length - 1
                        return (
                            <li key={i} className={isAnswer ? 'font-medium text-foreground' : 'text-muted-foreground'}>
                                {isAnswer && <span className="mr-1">✅ 정답:</span>}
                                <code className={isAnswer ? 'rounded bg-muted px-1' : ''}>{h}</code>
                            </li>
                        )
                    })}
                </ol>
            )}

            {shown > 0 && shown < hints.length && (
                <button className={btn} onClick={() => setShown(shown + 1)}>
                    다음 힌트 보기 ({shown}/{hints.length})
                </button>
            )}
        </div>
    )
}
