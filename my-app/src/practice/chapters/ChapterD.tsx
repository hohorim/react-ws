// ═══════════════════════════════════════════════════════════════
//  챕터 D — 탈출구 (Escape Hatches)
//  React "바깥" 세계와 엮는 도구들. 평소엔 잘 안 쓰지만 필요할 때만.
//  https://ko.react.dev/learn/escape-hatches
// ═══════════════════════════════════════════════════════════════
import { useEffect, useRef, useState } from 'react'
import { btn, type Chapter } from './shared'

// D-1) useRef — "리렌더를 일으키지 않는 상자"
//      state 와 달리 .current 를 바꿔도 화면이 안 바뀜. 렌더 사이 값은 유지됨.
//      Vue 비유: 반응형 아닌 인스턴스 변수(this.x 처럼). (Vue 의 ref 와 헷갈리지 말기!)
function RefDemo() {
    const clicksRef = useRef(0) // 바꿔도 리렌더 X
    const [shown, setShown] = useState(0)
    return (
        <div className="space-y-2 text-sm">
            <div className="flex gap-2">
                <button className={btn} onClick={() => (clicksRef.current += 1)}>
                    ref +1 (화면 안 바뀜)
                </button>
                <button className={btn} onClick={() => setShown(clicksRef.current)}>
                    지금 ref 값 화면에 반영
                </button>
            </div>
            <p className="text-muted-foreground">
                ref 실제값은 클릭마다 오르지만, 화면은 두 번째 버튼을 눌러야 갱신됨 → 마지막 반영값: {shown}
            </p>
            {/* 👉 TODO D-1 */}
        </div>
    )
}

// D-2) useRef 로 DOM 직접 조작 — ref={el} 로 실제 DOM 노드 잡기
//      Vue 비유: <input ref="el"> + this.$refs.el.focus()
function FocusDemo() {
    const inputRef = useRef<HTMLInputElement>(null)
    return (
        <div className="flex gap-2 text-sm">
            <input ref={inputRef} className="rounded border px-2 py-1" placeholder="여기에 포커스됨" />
            <button className={btn} onClick={() => inputRef.current?.focus()}>
                입력창 포커스
            </button>
            {/* 👉 TODO D-2 */}
        </div>
    )
}

// D-3) useEffect — "외부 시스템과 동기화" (타이머/구독/수동 fetch 등)
//      [의존성 배열] 이 바뀔 때 실행, return 한 함수는 "정리(cleanup)".
//      Vue 비유: onMounted + onUnmounted(정리) + watch(의존성) 합친 느낌.
function ClockDemo() {
    const [on, setOn] = useState(false)
    const [sec, setSec] = useState(0)
    useEffect(() => {
        if (!on) return
        const id = setInterval(() => setSec((s) => s + 1), 1000) // 시작
        return () => clearInterval(id) // 정리: on 이 바뀌거나 언마운트될 때 호출
    }, [on]) // ← on 이 바뀔 때마다 effect 재실행
    return (
        <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
                <button className={btn} onClick={() => setOn(!on)}>
                    {on ? '정지' : '시작'}
                </button>
                <button className={btn} onClick={() => setSec(0)}>
                    리셋
                </button>
                <span className="font-mono">{sec}초 경과</span>
            </div>
            <p className="text-muted-foreground">정지를 누르면 cleanup 이 setInterval 을 치워서 멈춥니다.</p>
        </div>
    )
}

// D-4) "Effect 가 필요 없을 수도 있다" — 안티패턴 주의!
//      다른 state 로부터 "계산되는 값"은 useEffect 로 또 다른 state 에 저장하지 말고
//      그냥 렌더 중에 계산하라 (= 파생 상태, 레슨 C-1). Vue 의 computed 와 같은 원칙.
function NoEffectDemo() {
    const [first, setFirst] = useState('호')
    const [last, setLast] = useState('림')
    const full = first + last // ✅ 렌더 중 계산. useEffect+setState 로 만들 필요 없음!
    return (
        <div className="space-y-2 text-sm">
            <div className="flex gap-2">
                <input className="w-16 rounded border px-2 py-1" value={first} onChange={(e) => setFirst(e.target.value)} />
                <input className="w-16 rounded border px-2 py-1" value={last} onChange={(e) => setLast(e.target.value)} />
            </div>
            <p>
                전체 이름: <b>{full}</b> (effect 없이 그냥 계산)
            </p>
        </div>
    )
}

// D-5) 커스텀 훅 — 로직 재사용. 이름은 반드시 use 로 시작.
//      Vue 비유: composable (useXxx 함수로 로직을 빼서 여러 곳에서 재사용).
function useToggle(initial = false) {
    const [on, setOn] = useState(initial)
    const toggle = () => setOn((o) => !o)
    return [on, toggle] as const // 튜플로 반환 (useState 처럼)
}
function CustomHookDemo() {
    const [open, toggleOpen] = useToggle(false) // 재사용 가능한 토글 로직
    return (
        <div className="space-y-2 text-sm">
            <button className={btn} onClick={toggleOpen}>
                {open ? '접기' : '펼치기'}
            </button>
            {open && <div className="rounded bg-muted p-3">커스텀 훅(useToggle)으로 열고 닫는 패널 🎉</div>}
            {/* 👉 TODO D-5 */}
        </div>
    )
}

export const chapterD: Chapter = {
    key: 'D',
    title: 'D. 탈출구 (Escape Hatches)',
    href: 'https://ko.react.dev/learn/escape-hatches',
    lessons: [
        { id: 'D-1', title: 'useRef (리렌더 안 하는 상자)', node: <RefDemo /> },
        { id: 'D-2', title: 'useRef 로 DOM 조작 (focus)', node: <FocusDemo /> },
        { id: 'D-3', title: 'useEffect (외부 시스템 동기화·정리)', node: <ClockDemo /> },
        { id: 'D-4', title: 'Effect 가 필요 없을 수도 (안티패턴)', node: <NoEffectDemo /> },
        { id: 'D-5', title: '커스텀 훅 (= composable)', node: <CustomHookDemo /> },
    ],
}
