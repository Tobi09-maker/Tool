import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/components/main-layout.jsx'
import { AllToolsPage } from '@/screens/all-tools-page.jsx'
import { AdminPage } from '@/screens/admin-page.jsx'
import { CategoriesPage } from '@/screens/categories-page.jsx'
import { DashboardPage } from '@/screens/dashboard-page.jsx'
import { EditToolPage } from '@/screens/edit-tool-page.jsx'
import { HistoryPage } from '@/screens/history-page.jsx'
import { MyToolsPage } from '@/screens/my-tools-page.jsx'
import { NotFoundPage } from '@/screens/not-found-page.jsx'
import { ProfilePage } from '@/screens/profile-page.jsx'
import { RegisterPage } from '@/screens/register-page.jsx'
import { SettingsPage } from '@/screens/settings-page.jsx'
import { ToolDetailsPage } from '@/screens/tool-details-page.jsx'
import { UsersPage } from '@/screens/users-page.jsx'
import { AccountManagementPage } from '@/screens/account-management-page.jsx'
import { ConfirmationPhotosPage } from '@/screens/confirmation-photos-page.jsx'
import { UserRegisterPage } from '@/screens/user-register-page.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="admin/accounts" element={<AccountManagementPage />} />
        <Route path="admin/confirmation-photos" element={<ConfirmationPhotosPage />} />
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
