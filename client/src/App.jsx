import { Navigate, Route, Routes } from 'react-router';
import AuthCard from './components/AuthCard.jsx';
import Landing from './pages/Landing.jsx';

export default function App() {
  return (
    <Routes>
      {/* The card is a child of the landing page, so opening it never reloads the page behind */}
      <Route path="/" element={<Landing />}>
        <Route path="login" element={<AuthCard key="login" mode="login" />} />
        <Route path="signup" element={<AuthCard key="signup" mode="signup" />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}