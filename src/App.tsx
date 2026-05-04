import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import { ProtectedRoute } from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ChatHistory from './pages/ChatHistory';
import KnowledgeBase from './pages/KnowledgeBase';
import Leads from './pages/Leads';
import APIKeys from './pages/APIKeys';
import Settings from './pages/Settings';

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
        />
        <Route
          path="/signup"
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Signup />}
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/history" element={<ChatHistory />} />
          <Route path="/dashboard/knowledge-base" element={<KnowledgeBase />} />
          <Route path="/dashboard/leads" element={<Leads />} />
          <Route path="/dashboard/api-keys" element={<APIKeys />} />
          <Route path="/dashboard/settings" element={<Settings />} />

          {/* Legacy app routes */}
          <Route path="/history" element={<Navigate to="/dashboard/history" replace />} />
          <Route path="/knowledge" element={<Navigate to="/dashboard/knowledge-base" replace />} />
          <Route path="/leads" element={<Navigate to="/dashboard/leads" replace />} />
          <Route path="/keys" element={<Navigate to="/dashboard/api-keys" replace />} />
          <Route path="/webhooks" element={<Navigate to="/dashboard/settings" replace />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/'} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
