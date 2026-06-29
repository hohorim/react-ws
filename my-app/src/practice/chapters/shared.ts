// 챕터 파일들이 공유하는 타입 & 스타일
import type { ReactNode } from 'react'

export type Lesson = { id: string; title: string; node: ReactNode }
export type Chapter = { key: string; title: string; href: string; lessons: Lesson[] }

// 자잘한 버튼 공용 스타일 (shadcn Button 안 써도 되게 Tailwind 로 직접)
export const btn = 'rounded border px-2 py-1 text-sm hover:bg-accent active:scale-95 transition'
