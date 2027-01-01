import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import Brand from './Brand.jsx';
import Button from './Button.jsx';
import Field from './Field.jsx';
import Modal from './Modal.jsx';

const text = {
  login: {
    title: 'Welcome back',
    intro: 'Log in with your email or mobile number.',
    button: 'Log in',
    question: 'New here?',
    other: 'Sign up',
    otherPath: '/signup',
  },
  signup: {
    title: 'Create your shelf',
    intro: 'Sign up with your email or mobile number.',
    button: 'Create account',
    question: 'Already have an account?',
    other: 'Log in',
    otherPath: '/login',
  },
};

export default function AuthCard({ mode }) {
  const { user, login, signup } = useAuth();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isSignup = mode === 'signup';
  const t = text[mode];

  // Covers both a fresh login and someone who was logged in already
  if (user) return <Navigate to={state?.from ?? '/dashboard'} replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    const details = Object.fromEntries(new FormData(event.currentTarget));
    setError('');
    setBusy(true);
    try {
      await (isSignup ? signup(details) : login(details));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <Modal label={t.button} header={<Brand dark />} onClose={() => navigate('/')}>
      <div>
        <h2 className="text-3xl">{t.title}</h2>
        <p className="mt-2 text-[15px] text-muted">{t.intro}</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4">
        {isSignup && <Field label="Your name" name="name" autoComplete="name" maxLength={60} required autoFocus />}
        <Field
          label="Email or mobile number"
          name="contact"
          autoComplete="username"
          autoCapitalize="none"
          required
          autoFocus={!isSignup}
        />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          minLength={isSignup ? 8 : undefined}
          hint={isSignup ? 'At least 8 characters.' : undefined}
          required
        />
        <p role="alert" className="text-[15px] font-medium text-danger empty:hidden">
          {error}
        </p>
        <Button disabled={busy}>{busy ? 'One moment...' : t.button}</Button>
      </form>

      <p>
        {t.question}{' '}
        <Link to={t.otherPath} state={state} className="font-semibold text-teal underline">
          {t.other}
        </Link>
      </p>
    </Modal>
  );
}