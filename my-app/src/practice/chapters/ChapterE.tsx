// ═══════════════════════════════════════════════════════════════
//  챕터 E — 실전 라이브러리 (이 프로젝트에 이미 깔린 것들)
//  "Learn React" 코어(A~D)가 안 다루는 3가지 상태를 전용 도구로:
//    · 서버 상태   → React Query
//    · 폼 상태     → React Hook Form + Zod
//    · 전역 상태   → Zustand (≈ Vue 의 Pinia)
//  더 완성된 실제 페이지 예제: UsersPage, LoginPage, CounterPage 참고.
// ═══════════════════════════════════════════════════════════════
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { create } from 'zustand'
import { btn, type Chapter } from './shared'

// ───────────────────────────────────────────────────────────────
// E-1) Zustand — props 없는 전역 store (≈ Vue 의 Pinia)
//   create() 로 store 정의 → 어느 컴포넌트든 훅으로 구독. selector 로 필요한 값만.
// ───────────────────────────────────────────────────────────────
type BearState = {
    bears: number
    addBear: () => void
    reset: () => void
}
const useBearStore = create<BearState>((set) => ({
    bears: 0,
    addBear: () => set((s) => ({ bears: s.bears + 1 })),
    reset: () => set({ bears: 0 }),
    // 👉 TODO E-1 (여기에 removeBear 액션 추가)
}))

// 아래 두 컴포넌트는 서로 props 를 안 주고받지만 같은 store 를 공유함
function BearCounter() {
    const bears = useBearStore((s) => s.bears) // selector: bears 만 구독
    return <span className="font-mono text-lg">🐻 × {bears}</span>
}
function BearControls() {
    const addBear = useBearStore((s) => s.addBear)
    const reset = useBearStore((s) => s.reset)
    return (
        <div className="flex gap-2">
            <button className={btn} onClick={addBear}>
                곰 추가
            </button>
            <button className={btn} onClick={reset}>
                초기화
            </button>
            {/* 👉 TODO E-1 (removeBear 버튼) */}
        </div>
    )
}
function ZustandDemo() {
    return (
        <div className="flex items-center gap-4 text-sm">
            <BearCounter />
            <BearControls />
        </div>
    )
}

// ───────────────────────────────────────────────────────────────
// E-2) React Query — 서버 상태(fetch/캐시/로딩/에러)를 useQuery 하나로
//   queryKey 가 바뀌면 자동으로 다시 가져오고, 같은 key 는 캐시 재사용.
//   (QueryClientProvider 는 App.tsx 최상위에 이미 깔려 있음)
// ───────────────────────────────────────────────────────────────
type Post = { id: number; title: string; body: string }
async function fetchPost(id: number): Promise<Post> {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    if (!res.ok) throw new Error('네트워크 오류')
    return res.json()
}
function QueryDemo() {
    const [id, setId] = useState(1)
    const { data, isLoading, isError, isFetching, refetch } = useQuery({
        queryKey: ['practice-post', id], // id 가 바뀌면 자동 재요청
        queryFn: () => fetchPost(id),
    })
    return (
        <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
                <button className={btn} onClick={() => setId((n) => n + 1)}>
                    다음 글
                </button>
                {/* 👉 TODO E-2 ("이전 글" 버튼) */}
                <button className={btn} onClick={() => refetch()}>
                    새로고침
                </button>
                <span className="text-muted-foreground">글 #{id} {isFetching && '(불러오는 중…)'}</span>
            </div>
            {isLoading && <p>불러오는 중...</p>}
            {isError && <p className="text-destructive">에러가 났어요. 새로고침 해보세요.</p>}
            {data && (
                <div className="rounded bg-muted p-3">
                    <p className="font-medium">{data.title}</p>
                    <p className="text-muted-foreground">{data.body}</p>
                </div>
            )}
        </div>
    )
}

// ───────────────────────────────────────────────────────────────
// E-3) React Hook Form + Zod — 폼 상태 + 검증
//   zod 스키마로 규칙 정의 → zodResolver 로 RHF 에 연결. errors 에 메시지 자동.
//   (shadcn 의 <Form> 으로 더 예쁘게 쓴 버전은 LoginPage.tsx 참고)
// ───────────────────────────────────────────────────────────────
const signupSchema = z.object({
    nickname: z.string().min(2, '닉네임은 2자 이상이어야 해요.'),
    // z.coerce 대신 그냥 number → 입력/출력 타입이 number 로 통일됨.
    // 문자열→숫자 변환은 아래 input 의 register(..., { valueAsNumber: true }) 가 담당.
    age: z.number({ message: '나이를 입력하세요.' }).min(1, '나이를 입력하세요.'),
    // 👉 TODO E-3 (email 필드 추가)
})
type SignupValues = z.infer<typeof signupSchema>

function FormDemo() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignupValues>({
        resolver: zodResolver(signupSchema),
        defaultValues: { nickname: '', age: 0 },
    })
    const [result, setResult] = useState('')

    return (
        <form
            onSubmit={handleSubmit((v) => setResult(`${v.nickname} (${v.age}세) 제출 완료 ✅`))}
            className="space-y-2 text-sm"
        >
            <div>
                <input className="rounded border px-2 py-1" placeholder="닉네임" {...register('nickname')} />
                {errors.nickname && <p className="text-xs text-destructive">{errors.nickname.message}</p>}
            </div>
            <div>
                <input
                    className="rounded border px-2 py-1"
                    type="number"
                    placeholder="나이"
                    {...register('age', { valueAsNumber: true })}
                />
                {errors.age && <p className="text-xs text-destructive">{errors.age.message}</p>}
            </div>
            {/* 👉 TODO E-3 (email 입력칸 + 에러 표시) */}
            <button className={btn} type="submit">
                제출
            </button>
            {result && <p className="text-muted-foreground">{result}</p>}
        </form>
    )
}

export const chapterE: Chapter = {
    key: 'E',
    title: 'E. 실전 라이브러리 (Query · RHF+Zod · Zustand)',
    href: 'https://tanstack.com/query/latest/docs/framework/react/overview',
    lessons: [
        { id: 'E-1', title: 'Zustand — 전역 store (≈ Pinia)', node: <ZustandDemo /> },
        { id: 'E-2', title: 'React Query — 서버 상태 fetch/캐시', node: <QueryDemo /> },
        { id: 'E-3', title: 'React Hook Form + Zod — 폼 검증', node: <FormDemo /> },
    ],
}
