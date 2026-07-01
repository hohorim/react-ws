// ─────────────────────────────────────────────────────────────
//  각 레슨의 "과제" + 점진적 힌트 (정답을 코드에서 분리해 둔 곳)
//
//  · task   : 무엇을 할지 (정답은 노출하지 않음)
//  · hints  : 화면에서 [힌트 보기 → 다음 힌트] 로 한 단계씩 펼쳐짐.
//             보통 [방향 잡기, 구체적 방법, 정답 코드] 순서.
//  · kind   : 'edit'(코드 고치기) | 'observe'(눌러보고 관찰만)
//
//  코드를 고칠 위치는 각 ChapterX.tsx 안의  👉 TODO <id>  주석을 찾으면 됩니다.
// ─────────────────────────────────────────────────────────────
export type PracticeTodo = {
    lessonId: string
    kind: 'edit' | 'observe'
    task: string
    hints: string[]
}

export const TODOS: PracticeTodo[] = [
    // ── 챕터 A ──────────────────────────────────────────────
    {
        lessonId: 'A-1',
        kind: 'edit',
        task: '인사말 문구를 자유롭게 바꿔보세요.',
        hints: ['return 안의 <p> 텍스트만 고치면 됩니다.', '예: <p className="text-sm">반가워요, 호림! 🙌</p>'],
    },
    {
        lessonId: 'A-2',
        kind: 'edit',
        task: '<p> 한 줄을 더 추가해보세요. (보너스: className 을 class 로 바꿔 경고를 본 뒤 되돌리기)',
        hints: [
            '기존 <p>...</p> 줄을 복사해 바로 아래 붙여넣으면 됩니다.',
            'JSX 는 형제 태그를 부모(div) 안에 그냥 나란히 둘 수 있어요.',
            '<p>두 번째 줄입니다!</p> 를 div 안에 한 줄 추가.',
        ],
    },
    {
        lessonId: 'A-3',
        kind: 'edit',
        task: 'name 을 본인 이름으로 바꾸고, 보너스로 {year * 2} 같은 계산식도 출력해보세요.',
        hints: ['const name 값을 바꾸면 화면도 같이 바뀝니다.', '중괄호 안엔 식도 들어갑니다: 올해의 두 배는 {year * 2}'],
    },
    {
        lessonId: 'A-4',
        kind: 'edit',
        task: '<Badge> 를 하나 더 추가해보세요.',
        hints: ['<Badge label="..." /> 를 형제로 하나 더 둡니다.', '예: <Badge label="TypeScript" />'],
    },
    {
        lessonId: 'A-5',
        kind: 'edit',
        task: 'isDone 이 true 일 때만 🎉 가 추가로 보이게 만들어보세요.',
        hints: [
            "JSX 안에서 '~일 때만' 은 && 를 씁니다.",
            '{조건 && <보일것>} 형태예요.',
            '{isDone && <span> 🎉</span>} 를 삼항 뒤에 덧붙이기.',
        ],
    },
    {
        lessonId: 'A-6',
        kind: 'edit',
        task: 'fruits 배열에 과일을 하나 더 추가해보세요.',
        hints: ['배열에 항목을 넣으면 .map 이 <li> 를 자동으로 하나 더 만듭니다.', "예: 배열 끝에 '🍊 오렌지' 추가."],
    },

    // ── 챕터 B ──────────────────────────────────────────────
    {
        lessonId: 'B-1',
        kind: 'edit',
        task: '마우스를 올렸을 때도 반응하도록 onMouseEnter 를 달아보세요.',
        hints: [
            'onClick 처럼 onMouseEnter={함수} 를 요소에 답니다.',
            "onMouseEnter={() => console.log('hover!')} 로 시작해 콘솔에서 확인.",
        ],
    },
    {
        lessonId: 'B-2',
        kind: 'edit',
        task: '"리셋" 버튼을 만들어 누르면 0 이 되게 하고, 버튼 안에 라벨 글자도 넣으세요.',
        hints: [
            'onClick 에서 setCount(0) 을 호출합니다.',
            '버튼은 <button>리셋</button> 처럼 태그 사이에 글자가 있어야 화면에 보여요. (지금 빈 버튼이 안 보이는 이유!)',
            '<button className={btn} onClick={() => setCount(0)}>리셋</button>',
        ],
    },
    {
        lessonId: 'B-3',
        kind: 'observe',
        task: '두 버튼을 눌러 결과(+1 vs +3)가 왜 다른지 비교해보세요.',
        hints: ['정답 코드는 없어요 — 동작 차이만 이해하면 완료! (값 스냅샷 vs 누적 함수)'],
    },
    {
        lessonId: 'B-4',
        kind: 'edit',
        task: '"전체 해제" 버튼을 추가해보세요.',
        hints: [
            '선택을 모두 비우려면 빈 배열로 set 합니다.',
            'setSelected([])',
            '<button className={btn} onClick={() => setSelected([])}>전체 해제</button>',
        ],
    },

    // ── 챕터 C ──────────────────────────────────────────────
    {
        lessonId: 'C-1',
        kind: 'edit',
        task: '테두리 두께도 isActive 에 따라 달라지게 만들어보세요.',
        hints: [
            'boxClass 처럼 isActive 로부터 또 하나의 값을 계산하면 됩니다.',
            "const border = isActive ? 'border-4' : 'border'",
            'className 템플릿 문자열에 ${border} 를 끼워넣기.',
        ],
    },
    {
        lessonId: 'C-2',
        kind: 'edit',
        task: 'NameInput 을 하나 더 넣어 같은 name 을 공유시켜보세요.',
        hints: [
            '같은 value/onChange 를 또 넘기면 두 입력창이 같은 상태를 봅니다.',
            '<NameInput value={name} onChange={setName} /> 를 한 줄 더.',
            '두 입력창 중 아무거나 쳐도 둘 다 같이 바뀌면 성공.',
        ],
    },
    {
        lessonId: 'C-3',
        kind: 'edit',
        task: "장바구니에 5개를 한 번에 담는 'add5' 를 추가하세요. (부작용은 reducer 말고 onClick 에서!)",
        hints: [
            "먼저 CartAction 타입에  | { type: 'add5' }  를 추가.",
            "reducer 에  case 'add5': return { count: state.count + 5, history: [...state.history, '5개 담음'] }",
            "버튼: onClick={() => dispatch({ type: 'add5' })}. alert 가 필요하면 reducer 가 아니라 이 onClick 안에서!",
        ],
    },
    {
        lessonId: 'C-4',
        kind: 'observe',
        task: '테마 토글을 눌러, ThemedLabel 이 props 없이도 색이 바뀌는 걸 확인하세요.',
        hints: ['관찰만 하면 완료! ThemedLabel 은 useContext 로 값을 직접 꺼내 씁니다.'],
    },
    {
        lessonId: 'C-5',
        kind: 'edit',
        task: "useTodos() 만 받아 '남은 N개' 를 보여주는 <RemainingCount /> 를 만들어 TodosDemo 안에 넣으세요.",
        hints: [
            '새 컴포넌트에서 const todos = useTodos() 로 읽기만 합니다.',
            '남은 개수 = todos.filter((t) => !t.done).length',
            'props 를 안 받는 게 포인트 — 값은 Context 에서 직접 꺼냅니다.',
        ],
    },

    // ── 챕터 D ──────────────────────────────────────────────
    {
        lessonId: 'D-1',
        kind: 'observe',
        task: '첫 버튼만 여러 번 누른 뒤 두 번째 버튼을 눌러, ref 가 리렌더를 안 일으킨다는 걸 확인하세요.',
        hints: ['관찰만 하면 완료! .current 변경은 화면을 다시 그리지 않습니다.'],
    },
    {
        lessonId: 'D-2',
        kind: 'edit',
        task: '입력창을 비우는 "지우기" 버튼을 추가해보세요.',
        hints: [
            'DOM 노드를 ref 로 직접 건드립니다.',
            'inputRef.current 가 있으면 그 .value 를 빈 문자열로.',
            "onClick={() => { if (inputRef.current) inputRef.current.value = '' }}",
        ],
    },
    {
        lessonId: 'D-3',
        kind: 'observe',
        task: '시작/정지를 눌러, 정지 시 cleanup 이 타이머를 멈추는 걸 확인하세요.',
        hints: ['관찰만 하면 완료! return 한 함수(clearInterval)가 cleanup 입니다.'],
    },
    {
        lessonId: 'D-4',
        kind: 'observe',
        task: 'effect 없이도 전체 이름이 즉시 갱신되는 이유를 한 줄로 설명해보세요.',
        hints: ['관찰만 하면 완료! full 은 매 렌더마다 first+last 로 다시 계산되니까요(= 파생 상태).'],
    },
    {
        lessonId: 'D-5',
        kind: 'edit',
        task: 'useToggle 을 한 번 더 호출해 두 번째 독립 패널을 만들어보세요.',
        hints: [
            '같은 훅을 또 호출하면 state 가 별개로 생깁니다.',
            'const [open2, toggleOpen2] = useToggle(false)',
            '버튼+패널 한 세트를 더 그리면 서로 독립적으로 열고 닫힙니다.',
        ],
    },
    {
        lessonId: 'D-6',
        kind: 'edit',
        task: 'items 를 12칸으로 늘리고, 맨 끝(11)으로 스크롤하는 버튼을 추가해보세요. (cleanup 없이도 동작하지만, 왜 delete 가 필요한지 생각해보기)',
        hints: [
            'const items = [0,1,2,3,4,5,6,7,8,9,10,11] 로 배열만 늘리면 li 도 자동으로 늘어납니다.',
            '버튼 추가: <button className={btn} onClick={() => scrollTo(11)}>맨 뒤(11)</button>',
            'ref 콜백의 return 함수(map.delete)는 li 가 사라질 때 호출돼 주소록에서 죽은 DOM 을 치웁니다. 안 지우면 사라진 노드를 계속 들고 있어 누수/오동작.',
        ],
    },

    // ── 챕터 E ──────────────────────────────────────────────
    {
        lessonId: 'E-1',
        kind: 'edit',
        task: '곰을 한 마리 빼는 removeBear 액션을 store 에 추가하고 버튼도 달아보세요.',
        hints: [
            'create((set) => ({ ... })) 객체 안에 새 액션을 추가합니다.',
            'removeBear: () => set((s) => ({ bears: Math.max(0, s.bears - 1) }))',
            "BearControls 에서 const removeBear = useBearStore((s) => s.removeBear) 로 꺼내 <button onClick={removeBear}>곰 빼기</button> 연결.",
        ],
    },
    {
        lessonId: 'E-2',
        kind: 'edit',
        task: '"이전 글" 버튼을 추가하되, id 가 1 미만으로 내려가지 않게 하세요.',
        hints: [
            'useState 의 setId 로 id 를 1 줄입니다.',
            'id 가 1 이하로 못 가게 막아야 해요 (Math.max).',
            'onClick={() => setId((n) => Math.max(1, n - 1))}',
        ],
    },
    {
        lessonId: 'E-3',
        kind: 'edit',
        task: '이메일 입력칸을 추가하고 zod 로 형식 검증까지 걸어보세요.',
        hints: [
            "스키마에 필드 추가: email: z.string().email('이메일 형식이 아니에요.')",
            "JSX 에 <input {...register('email')} /> 추가.",
            '에러 표시: {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}',
        ],
    },

    // ── 챕터 F (TypeScript) ─────────────────────────────────
    {
        lessonId: 'F-1',
        kind: 'edit',
        task: 'number 두 개를 곱하는 multiply 함수를 만들어, 출력에 "3 × 4 = 12" 도 보이게 하세요.',
        hints: [
            'add 처럼 인자에 타입을 적습니다: (a: number, b: number) => a * b',
            'const multiply = (a: number, b: number) => a * b',
            '<p> 안에 · 3 × 4 = <b>{multiply(3, 4)}</b> 추가.',
        ],
    },
    {
        lessonId: 'F-2',
        kind: 'edit',
        task: "user 객체에 nickname 을 넣어 화면에 '(별명: ...)' 이 뜨게 해보세요.",
        hints: [
            'nickname 은 옵셔널(?)이라 안 넣어도 에러는 안 나지만, 넣으면 화면에 표시되도록 이미 연결돼 있어요.',
            "const user: User = { id: 1, name: '호림', admin: true, nickname: '호리' }",
            '보너스: User 에서 nickname? 의 ? 를 지우면 "필수" 가 되어 빨간 줄이 뜨는 걸 확인해보기.',
        ],
    },
    {
        lessonId: 'F-3',
        kind: 'edit',
        task: 'interface Cat extends Animal 을 만들고, 🐱 고양이 카드를 한 줄 추가해보세요.',
        hints: [
            'Dog 처럼 Animal 을 상속해 고유 필드를 더합니다: interface Cat extends Animal { indoor: boolean }',
            "const cat: Cat = { name: '나비', indoor: true }",
            'return 의 <p> 아래에 🐱 {cat.name} 줄을 하나 더. (형제 태그가 2개면 <>...</> 로 감싸기)',
        ],
    },
    {
        lessonId: 'F-4',
        kind: 'edit',
        task: "Status 에 'error' 상태를 추가하고, 순환 버튼에도 끼워 넣으세요.",
        hints: [
            "유니언에 한 줄 더: type Status = 'idle' | 'loading' | 'done' | 'error'",
            "labelOf 에도 항목 추가: error: '❌ 에러'  (안 넣으면 Record 타입이 빨간 줄로 잡아줌!)",
            "order 배열에도 'error' 를 추가해야 '다음 상태' 로 돌다가 보입니다.",
        ],
    },
    {
        lessonId: 'F-5',
        kind: 'edit',
        task: '배열의 마지막 요소를 돌려주는 제네릭 함수 last<T> 를 만들어 출력에 추가하세요.',
        hints: [
            'first 를 거의 그대로 베끼되 인덱스만 바꿉니다.',
            'function last<T>(arr: T[]): T | undefined { return arr[arr.length - 1] }',
            "<p> 에 · last(['react','vue']) = <b>{last(['react','vue'])}</b> 추가.",
        ],
    },
    {
        lessonId: 'F-6',
        kind: 'observe',
        task: 'raw 의 타입을 unknown → any 로 바꿔보고, typeof 검사를 지워도 에러가 안 나는지 비교해보세요.',
        hints: [
            'any 로 바꾸면 raw.length 를 검사 없이 바로 써도 TS 가 막지 않습니다(=위험).',
            'unknown 은 좁히기 전엔 못 쓰게 막아 안전합니다. 차이를 느꼈으면 완료!',
        ],
    },
]

export const todoFor = (lessonId: string) => TODOS.find((t) => t.lessonId === lessonId)
