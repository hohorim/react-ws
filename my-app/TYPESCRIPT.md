# 📘 JS → TS 입문 노트

> Vue3 + **JS**만 하던 사람이 React + **TS**로 넘어올 때 딱 필요한 만큼만 정리한 노트.
> (자바 제네릭은 알고 있다는 가정 — 비교로 자주 등장)
>
> 실습: `Practice ▾ → F. TypeScript 타입 입문` (`/practice/f`) 에서 직접 만져보기

---

## 🗂️ 목차

1. [TS가 뭔가 — 한 문장](#1-ts가-뭔가--한-문장)
2. [JS vs TS 차이 한눈에](#2-js-vs-ts-차이-한눈에)
3. [최소 생존팩 — 이 5개면 다 읽힌다](#3-최소-생존팩--이-5개면-다-읽힌다)
4. [JS엔 없던 TS 문법 3종](#4-js엔-없던-ts-문법-3종-유니언--옵셔널--제네릭)
5. [`type` vs `interface` 완전 정리](#5-type-vs-interface-완전-정리)
6. [제네릭 `<T>` 더 알아보기](#6-제네릭-t-더-알아보기)
7. [비상구 — `any` vs `unknown`](#7-비상구--any-vs-unknown)
8. [한 장 치트시트](#8-한-장-치트시트)
9. [우리 my-app 코드에서 보기](#9-우리-my-app-코드에서-보기)

---

## 1. TS가 뭔가 — 한 문장

> **TS = JS + 타입.** 빌드하면 타입은 **전부 사라지고** 순수 JS만 남는다.

- 타입은 *실행되는 코드*가 아니라 **실수를 미리 잡아주는 설명**일 뿐.
- 런타임 동작은 JS와 100% 동일. TS가 하는 일은 **"빌드 전에 빨간 줄로 잘못을 알려주는 것"**.

```ts
const done: string[] = []
done.push(123)   // ❌ TS: "number는 string[]에 못 넣어" → 실행 전에 잡힘
```

---

## 2. JS vs TS 차이 한눈에

|              | **JS** (지금까지) | **TS** (지금부터) |
| ------------ | --------------- | --------------- |
| 타입         | ❌ 없음          | ✅ 있음 |
| 제네릭 `<T>` | ❌ 없음          | ✅ 있음 (자바와 동일) |
| 오류 발견    | 실행해봐야 알음   | **에디터에서 즉시** 빨간 줄 |
| 자동완성     | 약함            | 강력 (타입 기반) |
| 파일 확장자  | `.js` / `.jsx`  | `.ts` / `.tsx` |
| 최종 결과물  | JS              | **JS** (타입은 빌드 시 제거) |

> 💡 참고로 **Java**는 타입·제네릭 둘 다 있음 → TS는 "JS에 자바식 타입을 얹은 것"에 가깝다.

### JS 버릇 → TS 버릇

```js
// JS — 타입이 없으니 뭐든 됨 (실수해도 안 알려줌)
function useLocalStorage(key, initial) { ... }
const [done] = useLocalStorage('done', [])   // done이 뭔지 모름
```

```ts
// TS — "이건 문자열 배열" 이라고 알려줌
const [done] = useLocalStorage<string[]>('done', [])
done.push(123)   // ❌ 미리 잡아줌
```

---

## 3. 최소 생존팩 — 이 5개면 다 읽힌다

### ① 변수 타입 — `: 타입`을 **뒤에** 붙임

```ts
let name: string = '호림'
let age: number = 28
let isDone: boolean = false
let tags: string[] = ['react', 'vue']   // 문자열 배열 (자바 List<String>)
```

> ✅ **대부분 생략 가능** — 초깃값이 있으면 TS가 알아서 추론:
> ```ts
> let name = '호림'   // 자동으로 string
> ```
> 👉 **규칙: 초깃값 있으면 생략, 함수 인자처럼 추론 안 되는 곳만 적는다.**

### ② 함수 — 인자에는 **꼭**, 반환은 보통 생략

```ts
function add(a: number, b: number): number {
    return a + b
}
//          ↑ 인자 타입(필수)        ↑ 반환 타입(생략 가능, 추론됨)

const navClass = ({ isActive }: { isActive: boolean }) => `...`
//                  구조분해      ↑ 그 객체의 타입을 인라인으로
```

### ③ 객체 모양 — `type` 으로 이름 붙이기

```ts
type User = { id: number; name: string; admin: boolean }
const user: User = { id: 1, name: '호림', admin: true }
//          ↑ 이 설계도를 어기면(키 누락/오타) 빨간 줄
```

### ④ 배열 / 객체 모음

```ts
let nums: number[] = [1, 2, 3]
let users: User[] = [user]              // User 객체들의 배열
let map: Record<string, number> = {}    // 자바 Map<String, Integer>
```

### ⑤ 제네릭 `<T>` — 남이 만든 함수에 타입 넘기기

```ts
useState<string | null>(null)
useOutletContext<PracticeContext>()
```

---

## 4. JS엔 없던 TS 문법 3종 (유니언 · 옵셔널 · 제네릭)

### ① 유니언 `|` — "이거 또는 저거" (제일 많이 씀)

```ts
let bookmark: string | null = null          // string 이거나 null
type Status = 'idle' | 'loading' | 'done'    // 이 셋 중 하나만 (자바 enum 느낌)
```

> 리터럴 유니언(`'idle' | 'loading'`)은 **오타를 못 내게** 막아줌. 자동완성도 이 셋만 뜸.

### ② 옵셔널 `?` — 있을 수도 없을 수도

```ts
type Props = { label: string; count?: number }   // count는 없어도 됨
const a: Props = { label: 'A' }                   // ✅ OK
const b: Props = { label: 'B', count: 3 }         // ✅ OK
```

### ③ 제네릭 `<T>` — "타입을 인자로 받기" → [6번에서 자세히](#6-제네릭-t-더-알아보기)

---

## 5. `type` vs `interface` 완전 정리

### 5-1. "객체 모양(shape)"이란?

JS에선 객체를 그냥 만들었지만:
```js
const user = { id: 1, name: '호림' }   // 모양에 대한 약속 없음
```
TS의 "객체 모양"은 **어떤 키가 있고 각 값이 무슨 타입인지 적어둔 설계도**:
```ts
type User = { id: number; name: string }
```
이 설계도를 만드는 도구가 바로 **`type`** 과 **`interface`**.

### 5-2. 둘은 90% 똑같다

```ts
type User      = { id: number; name: string }   // type 으로
interface User = { id: number; name: string }    // interface 로 — 같은 의미
```

### 5-3. 차이나는 지점 (이것만!)

#### ① `type`만 되는 것 → **객체가 아닌 타입에 이름 붙이기**
```ts
type ID = string | number          // 유니언 — interface 불가
type Status = 'idle' | 'done'      // 리터럴 유니언
type Point = [number, number]      // 튜플
type Handler = (e: Event) => void  // 함수 타입 별칭
```

#### ② `interface`만 되는 것 → **선언 병합 (같은 이름 자동 합체)**
```ts
interface Win { a: number }
interface Win { b: number }   // ✅ 자동으로 { a, b } 로 합쳐짐

type T = { a: number }
type T = { b: number }        // ❌ 에러: 중복
```
> 보통 **라이브러리 타입을 바깥에서 확장**할 때만 씀 (예: `window`에 속성 추가). 앱 코드에선 거의 안 만남.

#### ③ 확장(상속) 문법만 다름 — 기능은 같음
```ts
interface Animal { name: string }
interface Dog extends Animal { breed: string }   // interface: extends

type Animal2 = { name: string }
type Dog2 = Animal2 & { breed: string }          // type: & (교차)
```

### 5-4. 언제 뭘 쓰나

| 상황 | 추천 | 이유 |
| --- | --- | --- |
| 유니언 / 리터럴 / 튜플 / 함수 타입 | **`type`** | `interface`로는 불가능 |
| 그냥 객체 props/state 모양 | 아무거나 | 기능 동일 |
| 라이브러리 공개 API · 클래스 규격 | **`interface`** | 사용자가 `extends`/병합으로 확장 가능 |
| 복잡한 타입 조합·가공 | **`type`** | `&`·유니언·유틸리티 타입과 잘 맞음 |

> ### ⭐ 현실 결론
> - **앱 코드(우리 my-app 같은 것)**: 👉 **`type` 하나로 통일**하면 고민 0.
> - **라이브러리를 만든다면**: 공개 객체 타입만 `interface`.
>
> 한 줄 요약: **"기본은 `type`, 객체 확장이 필요한 공개 API에서만 `interface`"**

---

## 6. 제네릭 `<T>` 더 알아보기

> `<...>` 안에 **타입을 인자로 넘기는** 것. 자바 `new ArrayList<String>()`와 같은 발상.

### 자바 ↔ TS 매핑

| Java | TypeScript |
| --- | --- |
| `List<String>` | `string[]` / `Array<string>` |
| `Map<String, Integer>` | `Map<string, number>` / `Record<string, number>` |
| `<T> T identity(T x)` | `function identity<T>(x: T): T` |
| `class Box<T>` | `class Box<T>` / `type Box<T> = ...` |
| `<T extends Number>` | `<T extends number>` |

### 직접 정의 — 우리 `useLocalStorage`가 실제 예시

```ts
//                       ↓ 타입 변수 선언
export function useLocalStorage<T>(key: string, initial: T) {
    const [value, setValue] = useState<T>(...)
    return [value, set] as const
}

useLocalStorage<string[]>('done', [])   // T = string[]
```

### `any`와 뭐가 다른가?

- `any` → 타입 검사를 **꺼버림** (JS로 후퇴)
- 제네릭 → 들어온 타입을 **그대로 흘려보내** 검사를 **유지**

```ts
function first<T>(arr: T[]): T | undefined { return arr[0] }
const n = first([1, 2, 3])       // n: number  ← 타입이 살아있음
const s = first(['a', 'b'])      // s: string
```

### Java와 다른 점 3가지
1. **타입 추론이 강함** — `<T>`를 대부분 안 써도 됨 (`identity(123)` → 자동 `number`)
2. **타입 소거가 더 철저** — 런타임에 제네릭이 **완전히 사라짐**. `new T()`·`T.class` 불가
3. **`type`/`interface`에도 붙음** — `type ApiResult<T> = { data: T; error: string | null }`

---

## 7. 비상구 — `any` vs `unknown`

```ts
let x: any        // 타입 검사 꺼버림 — JS로 되돌아가는 셈. 막힐 때 임시로만
let y: unknown    // any보다 안전 — 쓰기 전에 타입 확인(narrowing) 강제
```

```ts
const raw: unknown = '42'
// raw.length            ❌ unknown 은 바로 못 씀
const len = typeof raw === 'string' ? raw.length : 0   // ✅ 좁힌 뒤 사용
```

> ⚠️ `any`는 막힐 때 임시 탈출용. **습관 되면 TS 쓰는 의미가 없어짐.** 가능하면 `unknown` + 좁히기.

---

## 8. 한 장 치트시트

```ts
// ── 변수: 뒤에 : 타입 (초깃값 있으면 보통 생략) ──
const name: string = '호림'
const age = 28                            // number 로 추론

// ── 함수: 인자엔 꼭, 반환은 보통 생략 ──
function add(a: number, b: number) { return a + b }

// ── 객체 모양: 기본 type, 확장 공개 API만 interface ──
type User = { id: number; nickname?: string }   // ? = 옵셔널
interface Animal { name: string }
interface Dog extends Animal { breed: string }   // 상속

// ── 유니언: 이거 또는 저거 ──
let v: string | null = null
type Status = 'idle' | 'loading' | 'done'

// ── 배열 / 맵 ──
let nums: number[] = [1, 2, 3]
let map: Record<string, number> = {}

// ── 제네릭: 함수에 타입 넘기기 ──
useState<User>(...)
function first<T>(arr: T[]): T | undefined { return arr[0] }

// ── 비상구 ──
let a: any        // 검사 끔 (남발 금지)
let u: unknown    // 안전 — 좁힌 뒤 사용
```

---

## 9. 우리 my-app 코드에서 보기

| 개념 | 파일 / 위치 |
| --- | --- |
| `type` (객체 모양) | `src/practice/chapters/shared.ts` → `type Lesson`, `type Chapter` |
| `type` + 유니언 | `src/practice/chapters/ChapterF.tsx` → `type Status` |
| `interface` + `extends` | `ChapterF.tsx` → `interface Animal` / `interface Dog extends Animal` |
| 제네릭 직접 정의 | `src/practice/useLocalStorage.ts` → `useLocalStorage<T>` |
| 제네릭 사용 | `useState<string \| null>`, `useOutletContext<PracticeContext>` |
| 옵셔널 `?` | `ChapterF.tsx` → `nickname?: string` |

> 🧪 **직접 실습**: `npm run dev` → `Practice ▾ → F. TypeScript 타입 입문`
> 각 레슨의 **[과제]** 를 `ChapterF.tsx`에서 고쳐보고, 막히면 **[힌트 보기]** 를 단계별로.
> 추천 첫 실습: **F-2에서 `nickname?`의 `?`를 지워보기** → "옵셔널 → 필수"로 바뀌며 빨간 줄이 뜨는 걸 관찰.
