// ── named export (단일) ───────────────────────────────
// 이 프로젝트의 컴포넌트 컨벤션과 동일: export function ...
// 'type' import는 타입만 가져온다는 표시(런타임 코드 아님).
import type { PackingItem } from './data'

export function Item({ name, isPacked }: PackingItem) {
    // React: null 리턴 = 아무것도 렌더링 안 함 (Vue의 v-if="false")
    if (isPacked) {
        return null
    }
    return <li className="item">{name}</li>
}
