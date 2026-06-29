// 커스텀 훅 — localStorage 에 state 를 저장해 새로고침해도 유지.
// (챕터 D-5 "커스텀 훅" 의 실전 버전. Vue 의 composable 과 같은 패턴)
import { useState } from 'react'

export function useLocalStorage<T>(key: string, initial: T) {
    // 초깃값을 "한 번만" 읽도록 lazy initializer 사용
    const [value, setValue] = useState<T>(() => {
        try {
            const raw = localStorage.getItem(key)
            return raw !== null ? (JSON.parse(raw) as T) : initial
        } catch {
            return initial
        }
    })

    const set = (next: T) => {
        setValue(next)
        try {
            localStorage.setItem(key, JSON.stringify(next))
        } catch {
            /* 사파리 프라이빗 모드 등에서 실패할 수 있어 무시 */
        }
    }

    return [value, set] as const
}
