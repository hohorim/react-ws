// ─────────────────────────────────────────────────────────────
//  /practice/:chapterKey — 동적 라우트로 "한 챕터"만 렌더링
//
//  Vue:  route.params.chapterKey      ↔  React: useParams()
//  Vue:  inject('practice')           ↔  React: useOutletContext()
// ─────────────────────────────────────────────────────────────
import { useEffect } from 'react'
import { useLocation, useOutletContext, useParams } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { chapters } from '@/practice/chapters'
import { TodoPanel } from '@/practice/components/TodoPanel'
import type { PracticeContext } from './PracticeLayout'

export function ChapterPage() {
    const { chapterKey } = useParams() // URL 의 :chapterKey (예: 'a')
    const { hash } = useLocation()
    const { done, bookmark, toggleDone, toggleBookmark } = useOutletContext<PracticeContext>()

    // 대소문자 무시하고 챕터 찾기 (URL 은 소문자, key 는 대문자)
    const chapter = chapters.find((c) => c.key.toLowerCase() === chapterKey?.toLowerCase())

    // 책갈피 "이어하기"로 들어온 경우 → 해당 레슨으로 스크롤
    useEffect(() => {
        if (hash) {
            document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }, [hash, chapterKey])

    if (!chapter) {
        return (
            <p className="text-sm text-muted-foreground">
                "{chapterKey}" 챕터를 찾을 수 없어요. 상단 탭에서 다시 골라주세요.
            </p>
        )
    }

    return (
        <section className="space-y-4">
            <div className="border-b pb-1">
                <h2 className="text-lg font-semibold">{chapter.title}</h2>
                <a
                    href={chapter.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-muted-foreground underline"
                >
                    공홈 단원 열기 ↗
                </a>
            </div>

            {chapter.lessons.map((lesson) => (
                <div key={lesson.id} id={'lesson-' + lesson.id} className="scroll-mt-4">
                    <Card className={bookmark === lesson.id ? 'ring-2 ring-primary' : undefined}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                레슨 {lesson.id}. {lesson.title}
                                {done.includes(lesson.id) && <span title="완료">✅</span>}
                            </CardTitle>
                            <CardDescription>위젯을 눌러보고, 아래 [과제] 를 해당 챕터 파일에서 고쳐보세요.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {lesson.node}
                            <TodoPanel
                                lessonId={lesson.id}
                                done={done.includes(lesson.id)}
                                onToggleDone={() => toggleDone(lesson.id)}
                                bookmarked={bookmark === lesson.id}
                                onBookmark={() => toggleBookmark(lesson.id)}
                            />
                        </CardContent>
                    </Card>
                </div>
            ))}
        </section>
    )
}
