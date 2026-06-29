// ── named export 여러 개 ──────────────────────────────
// 중괄호로 골라서 가져온다. 이름을 바꿀 수 없다(그대로 써야 함).
// Vue 비유: composable 파일에서 export const useX, useY 여러 개 내보내는 느낌.

export type PackingItem = {
    name: string
    isPacked: boolean
}

export const initialItems: PackingItem[] = [
    { name: 'Space suit', isPacked: true },
    { name: 'Helmet with a golden leaf', isPacked: true },
    { name: 'Photo of Tam', isPacked: false },
]

// 같은 파일에서 named export 추가 (몇 개든 가능)
export const owner = 'Sally Ride'
