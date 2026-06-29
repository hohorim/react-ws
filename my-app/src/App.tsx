import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { queryClient } from '@/lib/queryClient'
import { RootLayout } from '@/components/layout/RootLayout'
import { HomePage } from '@/pages/HomePage'
import { CounterPage } from '@/pages/CounterPage'
import { UsersPage } from '@/pages/UsersPage'
import { LoginPage } from '@/pages/LoginPage'
import { PracticePage } from '@/pages/PracticePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route element={<RootLayout />}>
                        <Route index element={<HomePage />} />
                        <Route path="counter" element={<CounterPage />} />
                        <Route path="users" element={<UsersPage />} />
                        <Route path="login" element={<LoginPage />} />
                        <Route path="practice" element={<PracticePage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    )
}

export default App
