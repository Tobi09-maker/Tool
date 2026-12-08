import { Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/app-shell.jsx'
import { AllToolsPage } from '@/pages/all-tools-page.jsx'
import { AdminPage } from '@/pages/admin-page.jsx'
import { CategoriesPage } from '@/pages/categories-page.jsx'
import { DashboardPage } from '@/pages/dashboard-page.jsx'
import { EditToolPage } from '@/pages/edit-tool-page.jsx'
import { HistoryPage } from '@/pages/history-page.jsx'
import { MyToolsPage } from '@/pages/my-tools-page.jsx'
import { NotFoundPage } from '@/pages/not-found-page.jsx'
import { ProfilePage } from '@/pages/profile-page.jsx'
import { RegisterPage } from '@/pages/register-page.jsx'
import { SettingsPage } from '@/pages/settings-page.jsx'
import { ToolDetailsPage } from '@/pages/tool-details-page.jsx'
import { UsersPage } from '@/pages/users-page.jsx'
import { UserRegisterPage } from '@/pages/user-register-page.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="register/user" element={<UserRegisterPage />} />
        <Route path="my-tools" element={<MyToolsPage />} />
        <Route path="all-tools" element={<AllToolsPage />} />
        <Route path="tools/:code" element={<ToolDetailsPage />} />
        <Route path="tools/:code/edit" element={<EditToolPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
