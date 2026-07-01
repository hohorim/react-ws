// ─────────────────────────────────────────────────────────────
//  /practice 레이아웃 — 챕터 공통 머리말(제목·진행률·이어하기) + 챕터 전환 탭
//
//  ⭐ 상태 끌어올리기(lift up): done/bookmark 를 여기(부모)서 소유하고,
//     <Outlet context={...}> 로 자식 챕터 페이지에 내려줌.
//     → Vue 의 provide/inject 와 같은 역할 (React Router 의 useOutletContext)
//     이렇게 해야 챕터를 페이지로 쪼개도 "전체 진행률"이 한 곳에서 살아있음.
// ─────────────────────────────────────────────────────────────
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { chapters } from '@/practice/chapters'
import { btn } from '@/practice/chapters/shared'
import { useLocalStorage } from '@/practice/useLocalStorage'

// 자식(ChapterPage)에게 내려줄 값의 타입 — 자식은 useOutletContext 로 꺼내 씀
export type PracticeContext = {
    done: string[]
    bookmark: string | null
    toggleDone: (id: string) => void
    toggleBookmark: (id: string) => void
}

const tabClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-1 text-sm font-medium transition-colors ${
        isActive
            ? 'bg-primary text-primary-foreground'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
    }`

export function PracticeLayout() {
    const navigate = useNavigate()
    // 완료한 레슨 id 목록 / 책갈피 꽂은 레슨 id — 새로고침해도 유지
    const [done, setDone] = useLocalStorage<string[]>('practice-done', [])
    const [bookmark, setBookmark] = useLocalStorage<string | null>('practice-bookmark', null)

    const total = chapters.reduce((n, c) => n + c.lessons.length, 0)

    const toggleDone = (id: string) =>
        setDone(done.includes(id) ? done.filter((x) => x !== id) : [...done, id])
    const toggleBookmark = (id: string) => setBookmark(bookmark === id ? null : id)

    // 책갈피한 레슨이 어느 챕터에 있는지 찾아 그 챕터로 이동(+해시로 스크롤)
    const goToBookmark = () => {
        if (!bookmark) return
        const ch = chapters.find((c) => c.lessons.some((l) => l.id === bookmark))
        if (ch) navigate(`/practice/${ch.key.toLowerCase()}#lesson-${bookmark}`)
    }

    return (
        <div className="max-w-2xl space-y-6">
            <div className="space-y-3">
                <div>
                    <h1 className="text-2xl font-bold">리액트 종합 연습장</h1>
                    <p className="text-sm text-muted-foreground">
                        상단 <b>Practice ▾</b> 드롭다운이나 아래 탭에서 챕터를 고르세요. 각 레슨의 [과제] 를 해당 챕터 파일에서 고쳐보세요.
                    </p>
                </div>

                {/* 진행률 바 + 책갈피로 이어하기 (전체 챕터 합산) */}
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

                {/* 챕터 전환 탭 (페이지 내 소메뉴) */}
                <nav className="flex flex-wrap gap-1 border-b pb-2">
                    {chapters.map((c) => (
                        <NavLink key={c.key} to={`/practice/${c.key.toLowerCase()}`} className={tabClass}>
                            {c.key}
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* 선택된 챕터가 여기 렌더됨 — context 로 done/bookmark 를 자식에 전달 */}
            <Outlet context={{ done, bookmark, toggleDone, toggleBookmark } satisfies PracticeContext} />
        </div>
    )
}
