// ═══════════════════════════════════════════════════════════════
//  챕터 A — UI 표현하기 (Describing the UI)
//  https://ko.react.dev/learn/your-first-component
// ═══════════════════════════════════════════════════════════════
import type { Chapter } from './shared'

// A-1) 컴포넌트 = "화면을 return 하는 함수" (이름은 꼭 대문자 시작)
//      Vue: .vue 파일 1개 / <template> 한 덩어리
function Greeting() {
    return <p className="text-sm">안녕하세요, 리액트! 👋</p>
    // 👉 TODO A-1 (과제·힌트는 화면 카드에)
}

// A-2) JSX 규칙 — class→className, 태그 닫기, 최상위 1개(그래서 <>...</> 로 감쌈)
function JsxRules() {
    return (
        <div className="text-sm">
            <p>class 가 아니라 className 으로 스타일을 줍니다.</p>
            {/* 👉 TODO A-2 */}
            <hr className="my-1" /> {/* 태그는 반드시 닫기: <hr /> */}
        </div>
    )
}

// A-3) 중괄호 { } 로 JS 값/계산식 넣기 — Vue 의 {{ }} (단, 중괄호 1개)
function Curly() {
    const name = '호림' // 👉 TODO A-3
    const year = 2026
    return (
        <p className="text-sm">
            {name} 님, 올해 {year}년 · 내년 {year + 1}년!
        </p>
    )
}

// A-4) props — 부모 → 자식 단방향. 받을 땐 { } 구조분해. Vue props 와 동일
function Badge({ label }: { label: string }) {
    return <span className="rounded bg-primary px-2 py-1 text-xs text-primary-foreground">{label}</span>
}
function BadgeDemo() {
    return (
        <div className="flex gap-2">
            <Badge label="React" />
            <Badge label="Vue" />
            {/* 👉 TODO A-4 */}
        </div>
    )
}

// A-5) 조건부 렌더링 — 삼항 ? : / && (Vue 의 v-if)
function Status({ isDone }: { isDone: boolean }) {
    return <p className="text-sm">상태: {isDone ? '✅ 완료' : '⏳ 진행중'}</p>
}
function StatusDemo() {
    return (
        <div>
            <Status isDone={true} />
            <Status isDone={false} />
            {/* 👉 TODO A-5 */}
        </div>
    )
}

// A-6) 리스트 — 배열.map() + key (Vue 의 v-for + :key)
function FruitList() {
    const fruits = ['🍎 사과', '🍌 바나나', '🍇 포도'] // 👉 TODO A-6
    return (
        <ul className="list-disc pl-5 text-sm">
            {fruits.map((f) => (
                <li key={f}>{f}</li>
            ))}
        </ul>
    )
}

export const chapterA: Chapter = {
    key: 'A',
    title: 'A. UI 표현하기 (Describing the UI)',
    href: 'https://ko.react.dev/learn/your-first-component',
    lessons: [
        { id: 'A-1', title: '컴포넌트 = 화면 반환 함수', node: <Greeting /> },
        { id: 'A-2', title: 'JSX 규칙 (className·태그 닫기)', node: <JsxRules /> },
        { id: 'A-3', title: '중괄호 { } 로 JS 값 넣기', node: <Curly /> },
        { id: 'A-4', title: 'props (부모→자식 단방향)', node: <BadgeDemo /> },
        { id: 'A-5', title: '조건부 렌더링 (삼항·&&)', node: <StatusDemo /> },
        { id: 'A-6', title: '리스트 (.map + key)', node: <FruitList /> },
    ],
}
