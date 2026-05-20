import { ThemeProvider } from 'flowbite-react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppProvider'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import EmployeeListPage from './pages/EmployeeListPage'
import EmployeeCreatePage from './pages/EmployeeCreatePage'
import EmployeeEditPage from './pages/EmployeeEditPage'
import EmployeeDetailPage from './pages/EmployeeDetailPage'
import { hrisTheme } from './theme/flowbiteTheme'

export default function App() {
  return (
    <ThemeProvider theme={hrisTheme} root>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="employees" element={<EmployeeListPage />} />
              <Route path="employees/new" element={<EmployeeCreatePage />} />
              <Route path="employees/:id" element={<EmployeeDetailPage />} />
              <Route path="employees/:id/edit" element={<EmployeeEditPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  )
}
