// src/App.tsx
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layout Structure
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { ProjectNav } from './components/ProjectNav';

import { HomePage } from './components/HomePage';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { Summary } from './components/Summary';
import { Timeline } from './components/Timeline';
import { KanbanBoard } from './components/KanbanBoard';
import { Backlog } from './components/Backlog';
import { Calendar } from './components/Calendar';
import { List } from './components/List';
import { Development } from './components/Development';
import { Archived } from './components/Archived';

const ProtectedLayout = () => {
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-[#16181a]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-600 border-t-indigo-500" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen w-full bg-[#16181a] overflow-hidden">
      <Sidebar user={user} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar user={user} isLoading={isLoading} onLogout={logout} />
        <ProjectNav />
        <div className="flex-1 overflow-y-auto p-6 text-slate-100">
          <Outlet /> {/* Renders the nested routes (Summary, Board, etc.) */}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const { isAuthenticated, login } = useAuth();

  return (
    <Routes>
      {/* --- Public Paths --- */}
      <Route path="/" element={!isAuthenticated ? <HomePage /> : <Navigate to="/app/summary" replace />} />
      <Route path="/login" element={!isAuthenticated ? <LoginPage onLogin={login} /> : <Navigate to="/app/summary" replace />} />
      <Route path="/register" element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/app/summary" replace />} />

      {/* --- Protected Dashboard Area 🔒 --- */}
      <Route path="/app" element={<ProtectedLayout />}>
        <Route path="summary" element={<Summary />} />
        <Route path="timeline" element={<Timeline />} />
        <Route path="board" element={<KanbanBoard />} />
        <Route path="backlog" element={<Backlog />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="list" element={<List />} />
        <Route path="development" element={<Development />} />
        <Route path="archived" element={<Archived />} />
        <Route path="" element={<Navigate to="summary" replace />} />
      </Route>

      {/* Catch-all fallback */}
      <Route path="*" element={<Navigate to={isAuthenticated ? "/app/summary" : "/"} replace />} />
    </Routes>
  );
}