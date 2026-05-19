import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@shelfmarks/shared';
import { AuthScreen } from '@shelfmarks/ui';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/bookmarks" replace />} />
        <Route path="/bookmarks" element={<DashboardPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/bookmarks" replace />} />
      </Routes>
    </Layout>
  );
}
