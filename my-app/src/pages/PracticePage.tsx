// ─────────────────────────────────────────────────────────────
//  리액트 종합 연습장 — 공홈 "Learn React" 챕터 전부 (/practice)
//
//  레슨 본문:  src/practice/chapters/ChapterA~D.tsx
//  과제·힌트:  src/practice/chapters/todos.ts   (정답은 화면에서 단계별로 펼침)
//  교재(설명): src/practice/진행과업.txt
//
//  이 파일은 챕터를 카드로 "배치"하고, 완료 체크/책갈피/진행률을 관리합니다.
//  (완료·책갈피는 localStorage 에 저장 → 새로고침해도 유지)
// ─────────────────────────────────────────────────────────────
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { chapters } from '@/practice/chapters'
import { btn } from '@/practice/chapters/shared'
import { useLocalStorage } from '@/practice/useLocalStorage'
import { TodoPanel } from '@/practice/components/TodoPanel'

export function PracticePage() {
    // 완료한 레슨 id 목록 / 책갈피 꽂은 레슨 id — 둘 다 새로고침해도 유지됨
    const [done, setDone] = useLocalStorage<string[]>('practice-done', [])
    const [bookmark, setBookmark] = useLocalStorage<string | null>('practice-bookmark', null)

    const total = chapters.reduce((n, c) => n + c.lessons.length, 0)

    const toggleDone = (id: string) =>
        setDone(done.includes(id) ? done.filter((x) => x !== id) : [...done, id])
    const toggleBookmark = (id: string) => setBookmark(bookmark === id ? null : id)
    const goToBookmark = () => {
        if (bookmark) {
            document.getElementById('lesson-' + bookmark)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    return (
        <div className="max-w-2xl space-y-10">
            <div className="space-y-3">
                <div>
                    <h1 className="text-2xl font-bold">리액트 종합 연습장</h1>
                    <p className="text-sm text-muted-foreground">
                        위젯을 눌러보고, 각 레슨의 [과제] 를 해당 챕터 파일에서 고쳐보세요. 막히면 [힌트 보기] 를 단계별로.
                    </p>
                </div>

                {/* 진행률 바 + 책갈피로 이어하기 */}
                <div className="flex items-center gap-3 text-sm">
                    <div className="h-2 flex-1 overflow-hidden rounded bg-muted">
                        <div
                            className="h-full rounded bg-primary transition-all"
                            style={{ width: `${total ? (done.length / total) * 100 : 0}%` }}
                        />
                    </div>
                    <span className="whitespace-nowrap text-muted-foreground">
                        {done.length}/{total} 완료
                    </span>
                    <button
                        className={`${btn} disabled:opacity-40`}
                        onClick={goToBookmark}
                        disabled={!bookmark}
                        title={bookmark ? `레슨 ${bookmark} 로 이동` : '책갈피 없음'}
                    >
                        🔖 이어하기{bookmark ? ` (${bookmark})` : ''}
                    </button>
                </div>
            </div>

            {chapters.map((chapter) => (
                <section key={chapter.key} className="space-y-4">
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
            ))}
        </div>
    )
}
