// ═══════════════════════════════════════════════════════════════
//  챕터 B — 상호작용 추가하기 (Adding Interactivity)
//  https://ko.react.dev/learn/responding-to-events
// ═══════════════════════════════════════════════════════════════
import { useState } from 'react'
import { btn, type Chapter } from './shared'

// B-1) 이벤트에 응답하기 — onClick={함수}. ()를 붙이면 "즉시 실행"되니 주의!
//      Vue 의 @click="fn" 에 해당
function EventDemo() {
    return (
        <div className="flex gap-2">
            {/* ✅ 함수를 "넘김"  vs  ❌ onClick={alert(...)} 는 렌더 때 바로 실행됨 */}
            <button className={btn} onClick={() => alert('클릭됨!')}>
                눌러보기
            </button>
            {/* 👉 TODO B-1 */}
        </div>
    )
}

// B-2) useState — "화면을 바꾸는 기억". Vue: ref() / count.value++ ↔ setCount(c+1)
//      일반 let 변수를 바꿔도 화면 안 바뀜 → 오직 setState 만 리렌더!
function Counter() {
    const [count, setCount] = useState(0)
    return (
        <div className="flex items-center gap-2 text-sm">
            <button className={btn} onClick={() => setCount(count - 1)}>
                −
            </button>
            <span className="w-10 text-center font-mono">{count}</span>
            <button className={btn} onClick={() => setCount(count + 1)}>
                ＋
            </button>
            {/* 👉 TODO B-2 (지금 이 빈 버튼이 왜 안 보이는지도 힌트에) */}
            <button className={btn} onClick={() => setCount(0)}></button>
        </div>
    )
}

// B-3) state 업데이트 큐 — 같은 렌더 안에서 state 는 "스냅샷"으로 고정됨.
//      한 번에 여러 번 더하려면 "현재값 기준" 갱신함수 c => c + 1 을 써야 함.
function QueueDemo() {
    const [n, setN] = useState(0)
    return (
        <div className="space-y-2 text-sm">
            <span className="font-mono">n = {n}</span>
            <div className="flex gap-2">
                {/* ❌ count 스냅샷(0) 기준 → 세 번 다 0+1 = 결국 +1 만 됨 */}
                <button
                    className={btn}
                    onClick={() => {
                        setN(n + 1)
                        setN(n + 1)
                        setN(n + 1)
                    }}
                >
                    +1 × 3 (값 기준)
                </button>
                {/* ✅ 직전 결과 기준으로 누적 → 진짜 +3 */}
                <button
                    className={btn}
                    onClick={() => {
                        setN((c) => c + 1)
                        setN((c) => c + 1)
                        setN((c) => c + 1)
                    }}
                >
                    +1 × 3 (함수 기준)
                </button>
                <button className={btn} onClick={() => setN(0)}>
                    리셋
                </button>
            </div>
            <p className="text-muted-foreground">두 버튼 결과가 왜 다른지 비교해보세요 (스냅샷 vs 누적).</p>
        </div>
    )
}

// B-4) 배열/객체 불변 업데이트 — push/splice 직접 수정 금지! 새 배열을 만들어 set.
//      (복습: id:0 이 falsy 라 토글이 깨졌던 버그 → includes 로 판단!)
const TAGS = [
    { id: 0, name: 'React' }, // ← 일부러 id 0
    { id: 1, name: 'Vue' },
    { id: 2, name: 'TypeScript' },
]
function TagPicker() {
    const [selected, setSelected] = useState<number[]>([])
    function toggle(id: number) {
        // ✅ includes 면 id 0 도 안전. if(!find(...)) 였으면 0 에서 터짐
        if (selected.includes(id)) setSelected(selected.filter((x) => x !== id))
        else setSelected([...selected, id])
    }
    return (
        <div className="space-y-2 text-sm">
            <div className="flex gap-2">
                {TAGS.map((tag) => (
                    <button
                        key={tag.id}
                        className={`${btn} ${selected.includes(tag.id) ? 'bg-primary text-primary-foreground' : ''}`}
                        onClick={() => toggle(tag.id)}
                    >
                        {tag.name}
                    </button>
                ))}
            </div>
            <p className="text-muted-foreground">{selected.length}개 선택됨</p>
            {/* 👉 TODO B-4 */}
        </div>
    )
}

export const chapterB: Chapter = {
    key: 'B',
    title: 'B. 상호작용 추가하기 (Adding Interactivity)',
    href: 'https://ko.react.dev/learn/responding-to-events',
    lessons: [
        { id: 'B-1', title: '이벤트에 응답하기 (onClick)', node: <EventDemo /> },
        { id: 'B-2', title: 'useState — 화면을 바꾸는 기억', node: <Counter /> },
        { id: 'B-3', title: 'state 업데이트 큐 (스냅샷 vs 누적)', node: <QueueDemo /> },
        { id: 'B-4', title: '배열 불변 업데이트 (id:0 버그 복습)', node: <TagPicker /> },
    ],
}
