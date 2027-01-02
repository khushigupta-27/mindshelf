import { Navigate, Route, Routes } from 'react-router';
import AppLayout from './components/AppLayout.jsx';
import AuthCard from './components/AuthCard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import ComingSoon from './pages/ComingSoon.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Landing from './pages/Landing.jsx';

export default function App() {
  return (
    <Routes>
      {/* The card is a child of the landing page, so opening it never reloads the page behind */}
      <Route path="/" element={<Landing />}>
        <Route path="login" element={<AuthCard key="login" mode="login" />} />
        <Route path="signup" element={<AuthCard key="signup" mode="signup" />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="tasks" element={<ComingSoon title="Tasks" version="0.2.0" />} />
          <Route path="lists" element={<ComingSoon title="Lists" version="0.3.0" />} />
          <Route path="notes" element={<ComingSoon title="Notes" version="0.4.0" />} />
          <Route path="rewards" element={<ComingSoon title="Rewards" version="0.7.0" />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}