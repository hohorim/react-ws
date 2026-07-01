import { createBrowserRouter, Navigate } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { HomePage } from '@/pages/HomePage'
import { CounterPage } from '@/pages/CounterPage'
import { UsersPage } from '@/pages/UsersPage'
import { LoginPage } from '@/pages/LoginPage'
import { PracticeLayout } from '@/pages/PracticeLayout'
import { ChapterPage } from '@/pages/ChapterPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { chapters } from '@/practice/chapters'

const firstChapterKey = chapters[0].key.toLowerCase() // 첫 챕터로 보낼 기본값

// Vue의 router.js처럼, 라우트를 객체 배열로 한곳에 정의합니다.
export const router = createBrowserRouter([
    {
        element: <RootLayout />, // 공통 레이아웃 (Vue: <router-view>를 품은 부모 라우트)
        children: [
            { index: true, element: <HomePage /> }, // path: '/'
            { path: 'counter', element: <CounterPage /> },
            { path: 'users', element: <UsersPage /> },
            { path: 'login', element: <LoginPage /> },
            // 중첩 + 동적 라우트 — Vue: { path: 'practice', children: [{ path: ':chapterKey' }] }
            {
                path: 'practice',
                element: <PracticeLayout />,
                children: [
                    // /practice 로만 오면 첫 챕터로 리다이렉트 (Vue: redirect 옵션)
                    { index: true, element: <Navigate to={firstChapterKey} replace /> },
                    { path: ':chapterKey', element: <ChapterPage /> },
                ],
            },
            { path: '*', element: <NotFoundPage /> }, // Vue의 catch-all
        ],
    },
])
