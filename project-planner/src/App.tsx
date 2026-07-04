import { Routes, Route, Navigate, Outlet, useParams } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { ProjectProvider } from "./context/ProjectContext";

// Layout & Pages
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { ProjectNav } from "./components/ProjectNav";
import { HomePage } from "./components/HomePage";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { ForYouPage } from "./components/ForYouPage";
import { Backlog } from "./components/Backlog/Backlog";
import { Timeline } from "./components/Timeline";
import { List } from "./components/List";
import { Development } from "./components/Development";
import { Archived } from "./components/Archived";
import "./app.css";
import { KanbanBoard } from "./components/Board/KanbanBoard";
import { Summary } from "./components/Summary/Summary";
import { Calendar } from "./components/Calendar/Calendar";

const ProtectedLayout = () => {
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  if (isLoading) return <div>Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen w-full bg-[#16181a] overflow-hidden">
      <Sidebar user={user} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar user={user} isLoading={isLoading} onLogout={logout} />
        <ProjectNav />
        <div className="flex-1 overflow-y-auto p-6 text-slate-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const { isAuthenticated, login } = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={
          !isAuthenticated ? (
            <HomePage />
          ) : (
            <Navigate to="/app/for-you" replace />
          )
        }
      />
      <Route
        path="/login"
        element={
          !isAuthenticated ? (
            <LoginPage onLogin={login} />
          ) : (
            <Navigate to="/app/for-you" replace />
          )
        }
      />
      <Route
        path="/register"
        element={
          !isAuthenticated ? (
            <RegisterPage />
          ) : (
            <Navigate to="/app/for-you" replace />
          )
        }
      />

      <Route path="/app" element={<ProtectedLayout />}>
        <Route path="for-you" element={<ForYouPage />} />

        <Route path="project/:projectId" element={<ProjectProviderWrapper />}>
          <Route path="summary" element={<Summary />} />
          <Route path="backlog" element={<Backlog />} />
          <Route path="board" element={<KanbanBoard />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="timeline" element={<Timeline />} />
          <Route path="list" element={<List />} />
          <Route path="development" element={<Development />} />
          <Route path="archived" element={<Archived />} />
          <Route index element={<Navigate to="summary" replace />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// Simple wrapper to inject context
const ProjectProviderWrapper = () => {
  const { projectId } = useParams();
  return (
    <ProjectProvider projectId={Number(projectId)}>
      <Outlet />
    </ProjectProvider>
  );
};
