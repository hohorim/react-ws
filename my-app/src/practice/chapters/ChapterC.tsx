// ═══════════════════════════════════════════════════════════════
//  챕터 C — State 관리하기 (Managing State)
//  https://ko.react.dev/learn/reacting-to-input-with-state
// ═══════════════════════════════════════════════════════════════
import { createContext, useContext, useReducer, useState } from 'react'
import { btn, type Chapter } from './shared'

// C-1) 파생 상태 — "화면용 값은 state 에서 계산하라" (Vue 의 computed)
//      (복습: Picture 에서 className 이 안 바뀌던 버그)
function ActiveBox() {
    const [isActive, setIsActive] = useState(false)
    const boxClass = isActive ? 'bg-primary text-primary-foreground' : 'bg-muted' // = computed
    const label = isActive ? '켜짐 (클릭하면 꺼짐)' : '꺼짐 (클릭하면 켜짐)'
    return (
        <button className={`w-full rounded p-4 text-sm ${boxClass}`} onClick={() => setIsActive(!isActive)}>
            {label}
        </button>
    )
    // 👉 TODO C-1
}

// C-2) 컴포넌트 간 state 공유 = 상태 끌어올리기(Lifting State Up)
//      두 자식이 같은 값을 쓰면, 상태를 공통 부모로 올리고 props 로 내려준다.
function NameInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
    return <input className="rounded border px-2 py-1 text-sm" value={value} onChange={(e) => onChange(e.target.value)} />
}
function LiftingDemo() {
    const [name, setName] = useState('호림') // 부모가 상태 1개만 소유
    return (
        <div className="space-y-2 text-sm">
            <NameInput value={name} onChange={setName} />
            <p>
                안녕하세요, <b>{name || '???'}</b> 님!
            </p>
            {/* 👉 TODO C-2 */}
        </div>
    )
}

// C-3) useReducer — 복잡한 상태 전이를 한곳에. reducer 는 "순수"해야 함!
//      (복습: reducer 에 alert 넣으면 StrictMode 가 2번 호출해서 들춰냄)
//      Vue 비유: Vuex 의 mutation = reducer / action = 이벤트 핸들러
type CartState = { count: number; history: string[] }
type CartAction = { type: 'add' } | { type: 'remove' } | { type: 'reset' }
function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) { // ⚠️ 여기엔 부작용(alert/fetch) 금지! 순수 계산만
        case 'add':
            return { count: state.count + 1, history: [...state.history, '담음'] }
        case 'remove':
            return { count: Math.max(0, state.count - 1), history: [...state.history, '뺌'] }
        case 'reset':
            return { count: 0, history: [] }
        default:
            throw Error('Unknown action')
    }
}
function CartDemo() {
    const [state, dispatch] = useReducer(cartReducer, { count: 0, history: [] })
    return (
        <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
                <button className={btn} onClick={() => dispatch({ type: 'add' })}>
                    담기
                </button>
                <button className={btn} onClick={() => dispatch({ type: 'remove' })}>
                    빼기
                </button>
                <button className={btn} onClick={() => dispatch({ type: 'reset' })}>
                    초기화
                </button>
                <span className="font-mono">장바구니: {state.count}개</span>
            </div>
            <p className="text-muted-foreground">기록: {state.history.join(' → ') || '(없음)'}</p>
            {/* 👉 TODO C-3 */}
        </div>
    )
}

// C-4) useContext — prop drilling 없이 깊은 곳에 값 꽂기. Vue 의 provide/inject 와 1:1
//      provide('theme', x)  ↔  <ThemeContext.Provider value={x}>
//      inject('theme')      ↔  useContext(ThemeContext)
const ThemeContext = createContext<'light' | 'dark'>('light')
function ThemedLabel() {
    const theme = useContext(ThemeContext) // props 없이 직접 꺼냄 (inject)
    const cls = theme === 'dark' ? 'bg-zinc-800 text-zinc-100' : 'bg-zinc-100 text-zinc-900'
    return <div className={`rounded p-3 ${cls}`}>현재 테마: {theme}</div>
}
function ThemeDemo() {
    const [theme, setTheme] = useState<'light' | 'dark'>('light')
    return (
        <ThemeContext.Provider value={theme}>
            <div className="space-y-2 text-sm">
                <button className={btn} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                    테마 토글
                </button>
                <ThemedLabel /> {/* theme 을 props 로 안 넘김! */}
            </div>
        </ThemeContext.Provider>
    )
}

// C-5) 최종 보스 — Context + Reducer (실무 표준: props 없는 전역 store)
//      = Pinia/Vuex 없이 provide/inject 로 store 를 만든 셈
type Todo = { id: number; text: string; done: boolean }
type TodoAction = { type: 'toggle'; id: number } | { type: 'add'; text: string }
const TodosContext = createContext<Todo[]>([])
const TodosDispatchContext = createContext<React.Dispatch<TodoAction>>(() => {})
function todosReducer(todos: Todo[], action: TodoAction): Todo[] {
    switch (action.type) {
        case 'toggle':
            return todos.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t))
        case 'add':
            return [...todos, { id: todos.length, text: action.text, done: false }]
        default:
            throw Error('Unknown action')
    }
}
function TodosProvider({ children }: { children: React.ReactNode }) {
    const [todos, dispatch] = useReducer(todosReducer, [
        { id: 0, text: 'useContext 단원 끝내기', done: false },
        { id: 1, text: 'provide/inject 와 비교 정리', done: true },
    ])
    return (
        <TodosContext.Provider value={todos}>
            <TodosDispatchContext.Provider value={dispatch}>{children}</TodosDispatchContext.Provider>
        </TodosContext.Provider>
    )
}
const useTodos = () => useContext(TodosContext) // inject 대신 커스텀 훅
const useTodosDispatch = () => useContext(TodosDispatchContext)
function TodoItems() {
    const todos = useTodos()
    const dispatch = useTodosDispatch()
    return (
        <ul className="space-y-1 text-sm">
            {todos.map((t) => (
                <li key={t.id}>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={t.done} onChange={() => dispatch({ type: 'toggle', id: t.id })} />
                        <span className={t.done ? 'text-muted-foreground line-through' : ''}>{t.text}</span>
                    </label>
                </li>
            ))}
        </ul>
    )
}
function AddTodo() {
    const [text, setText] = useState('')
    const dispatch = useTodosDispatch()
    return (
        <div className="flex gap-2 text-sm">
            <input
                className="rounded border px-2 py-1"
                placeholder="할 일 추가"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button
                className={btn}
                onClick={() => {
                    if (!text.trim()) return
                    dispatch({ type: 'add', text })
                    setText('')
                }}
            >
                추가
            </button>
        </div>
    )
}
function TodosDemo() {
    return (
        <TodosProvider>
            <div className="space-y-2">
                <AddTodo /> {/* AddTodo·TodoItems 둘 다 props 0개 — 전부 Context 에서 */}
                <TodoItems />
            </div>
        </TodosProvider>
    )
    // 👉 TODO C-5
}

export const chapterC: Chapter = {
    key: 'C',
    title: 'C. State 관리하기 (Managing State)',
    href: 'https://ko.react.dev/learn/reacting-to-input-with-state',
    lessons: [
        { id: 'C-1', title: '파생 상태 (Picture 버그 복습)', node: <ActiveBox /> },
        { id: 'C-2', title: '상태 끌어올리기 (Lifting State Up)', node: <LiftingDemo /> },
        { id: 'C-3', title: 'useReducer (alert 2번 버그 복습)', node: <CartDemo /> },
        { id: 'C-4', title: 'useContext (= provide/inject)', node: <ThemeDemo /> },
        { id: 'C-5', title: '최종 보스: Context + Reducer', node: <TodosDemo /> },
    ],
}
