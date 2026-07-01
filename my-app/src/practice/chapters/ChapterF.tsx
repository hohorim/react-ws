// ═══════════════════════════════════════════════════════════════
//  챕터 F — TypeScript 타입 입문 (JS 만 하던 사람을 위한 최소 생존팩)
//  "TS = JS + 타입". 빌드하면 타입은 전부 사라지고 순수 JS 만 남습니다.
//  → 타입은 '실행되는 코드'가 아니라 '실수를 미리 잡아주는 설명'일 뿐.
// ═══════════════════════════════════════════════════════════════
import { useState } from 'react'
import { btn, type Chapter } from './shared'

// ───────────────────────────────────────────────────────────────
// F-1) 타입 추론 vs 명시 — 대부분은 안 적어도 TS 가 알아서 추론함
//      적어야 하는 곳: 추론 불가능한 '함수 인자' 정도.
// ───────────────────────────────────────────────────────────────
function TypeBasics() {
    const who = '호림' // ← : string 안 써도 string 으로 추론됨 (변수에 마우스 올려보기)
    const year = 2026 // ← number 로 추론
    // 함수 인자는 추론이 안 되니 직접 명시. 반환 타입은 보통 생략(추론됨).
    const add = (a: number, b: number) => a + b
    // 👉 TODO F-1 (number 두 개를 곱하는 multiply 를 만들어 아래 출력에 추가)
    return (
        <p className="text-sm">
            {who} · {year}년 · 2 + 3 = <b>{add(2, 3)}</b>
        </p>
    )
}

// ───────────────────────────────────────────────────────────────
// F-2) type — '객체 모양'에 이름 붙이기 (제일 많이 쓰는 형태)
//      User 타입을 어기면(필드 누락/오타) 빨간 줄로 즉시 알려줌.
// ───────────────────────────────────────────────────────────────
type User = {
    id: number
    name: string
    admin: boolean
    nickname?: string // ?  = 옵셔널(있어도 되고 없어도 됨)
    // 👉 TODO F-2 (nickname 에 값을 넣어 화면에 '(별명: ...)' 이 뜨게 해보기)
}
function TypeObjectDemo() {
    const user: User = { id: 1, name: '호림', admin: true }
    return (
        <p className="text-sm">
            #{user.id} {user.name} {user.admin && '👑'}
            {user.nickname && <span className="text-muted-foreground"> (별명: {user.nickname})</span>}
        </p>
    )
}

// ───────────────────────────────────────────────────────────────
// F-3) interface — 객체 모양 정의 (type 과 거의 같음) + extends 로 상속
//      "확장 가능한 객체/클래스 규격"에 어울림.
// ───────────────────────────────────────────────────────────────
interface Animal {
    name: string
}
interface Dog extends Animal {
    breed: string // Animal 의 name 을 물려받고 breed 를 추가
}
// 👉 TODO F-3 (interface Cat extends Animal 을 만들고 makeCat 카드를 추가)
function InterfaceDemo() {
    const dog: Dog = { name: '뽀삐', breed: '말티즈' }
    return (
        <p className="text-sm">
            🐶 {dog.name} <span className="text-muted-foreground">({dog.breed})</span>
        </p>
    )
}

// ───────────────────────────────────────────────────────────────
// F-4) 유니언 | + 리터럴 + 옵셔널 — JS 엔 없던, TS 에서 제일 자주 만남
//      Status 는 '이 셋 중 하나'로 고정 (자바 enum 느낌). 오타 내면 에러.
// ───────────────────────────────────────────────────────────────
type Status = 'idle' | 'loading' | 'done' // 👉 TODO F-4 (| 'error' 추가)
const order: Status[] = ['idle', 'loading', 'done']
const labelOf: Record<Status, string> = {
    idle: '⏳ 대기',
    loading: '🔄 로딩',
    done: '✅ 완료',
}
function UnionDemo() {
    const [status, setStatus] = useState<Status>('idle')
    const next = () => setStatus(order[(order.indexOf(status) + 1) % order.length])
    return (
        <div className="flex items-center gap-3 text-sm">
            <span className="rounded bg-muted px-2 py-1 font-mono">{labelOf[status]}</span>
            <button className={btn} onClick={next}>
                다음 상태
            </button>
        </div>
    )
}

// ───────────────────────────────────────────────────────────────
// F-5) 제네릭 <T> — '타입을 인자로 받는' 함수/타입 (자바 제네릭과 동일)
//      any 와 달리 들어온 타입을 그대로 흘려보내 검사를 유지함.
// ───────────────────────────────────────────────────────────────
function first<T>(arr: T[]): T | undefined {
    return arr[0] // 어떤 배열이 와도 첫 요소 타입을 그대로 반환
}
// 👉 TODO F-5 (마지막 요소를 주는 last<T> 를 만들어 아래에 출력 추가)
function GenericDemo() {
    const n = first([10, 20, 30]) // n: number | undefined
    const s = first(['react', 'vue']) // s: string | undefined
    return (
        <p className="text-sm">
            first([10,20,30]) = <b>{n}</b> · first(['react','vue']) = <b>{s}</b>
        </p>
    )
}

// ───────────────────────────────────────────────────────────────
// F-6) any vs unknown — 막힐 때의 비상구 (관찰)
//      any  : 검사 꺼버림(=JS 로 후퇴). unknown : 쓰기 전에 타입 확인 강제(안전).
// ───────────────────────────────────────────────────────────────
function AnyUnknownDemo() {
    const raw: unknown = '42' // 서버 응답처럼 '무엇인지 모르는' 값
    // unknown 은 바로 못 씀 → typeof 로 좁혀야(narrow) 사용 가능
    const len = typeof raw === 'string' ? raw.length : 0
    return (
        <p className="text-sm">
            unknown 값 "<b>{String(raw)}</b>" → string 으로 좁힌 뒤 length = <b>{len}</b>
        </p>
    )
}

export const chapterF: Chapter = {
    key: 'F',
    title: 'F. TypeScript 타입 입문 (JS → TS)',
    href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
    lessons: [
        { id: 'F-1', title: '타입 추론 vs 명시', node: <TypeBasics /> },
        { id: 'F-2', title: 'type — 객체 모양에 이름 붙이기', node: <TypeObjectDemo /> },
        { id: 'F-3', title: 'interface + extends (상속)', node: <InterfaceDemo /> },
        { id: 'F-4', title: '유니언 | · 리터럴 · 옵셔널 ?', node: <UnionDemo /> },
        { id: 'F-5', title: '제네릭 <T> (타입을 인자로)', node: <GenericDemo /> },
        { id: 'F-6', title: 'any vs unknown (비상구)', node: <AnyUnknownDemo /> },
    ],
}
