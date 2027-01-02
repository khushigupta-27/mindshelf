import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import EditProfile from './EditProfile.jsx';

function Avatar({ name }) {
  return (
    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-aqua font-semibold text-[#08323c]">
      {name[0].toUpperCase()}
    </span>
  );
}

export default function ProfileMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const ref = useRef(null);

  // While open, close on a click outside or on Esc
  useEffect(() => {
    if (!open) return;
    const onPointer = (event) => !ref.current.contains(event.target) && setOpen(false);
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  async function handleLogout() {
    try {
      await logout();
      // A full page load also clears this person's data from memory
      window.location.assign('/');
    } catch (err) {
      setError(err.message);
    }
  }

  const item = 'min-h-11 w-full rounded-lg px-2.5 text-left font-medium hover:bg-mist';

  return (
    <div ref={ref} className="relative ml-auto">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={`Profile: ${user.name}`}
        className="flex min-h-12 items-center gap-2.5 rounded-lg px-1 font-medium md:pr-2.5 md:hover:bg-mist"
      >
        <Avatar name={user.name} />
        <span className="max-w-48 truncate max-md:hidden">{user.name}</span>
        <ChevronDown size={18} aria-hidden="true" className="max-md:hidden" />
      </button>

      {open && (
        <div className="absolute top-14 right-0 w-72 rounded-xl border border-line bg-white p-4 text-ink shadow-xl">
          <div className="mb-2 flex items-center gap-3 border-b border-line pb-3.5 leading-tight">
            <Avatar name={user.name} />
            <div className="min-w-0 wrap-break-word">
              <p className="font-semibold">{user.name}</p>
              <p className="text-[15px] text-muted">{user.contact}</p>
            </div>
          </div>
          <button type="button" className={item} onClick={() => { setOpen(false); setEditing(true); }}>
            Edit profile
          </button>
          <button type="button" className={`${item} text-danger`} onClick={handleLogout}>
            Log out
          </button>
          <p role="alert" className="px-2.5 pt-2 text-[15px] text-danger empty:hidden">{error}</p>
        </div>
      )}

      {editing && <EditProfile onClose={() => setEditing(false)} />}
    </div>
  );
}