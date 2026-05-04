import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import { ProtectedRoute } from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ChatHistory from './pages/ChatHistory';
import KnowledgeBase from './pages/KnowledgeBase';
import Leads from './pages/Leads';
import APIKeys from './pages/APIKeys';
import Webhooks from './pages/Webhooks';

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} 
        />
        <Route 
          path="/signup" 
          element={isAuthenticated ? <Navigate to="/" replace /> : <Signup />} 
        />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/history" element={<ChatHistory />} />
          <Route path="/knowledge" element={<KnowledgeBase />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/keys" element={<APIKeys />} />
          <Route path="/webhooks" element={<Webhooks />} />
        </Route>
        
        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
