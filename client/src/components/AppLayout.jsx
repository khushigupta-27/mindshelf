import { Award, CircleCheck, House, List, StickyNote } from 'lucide-react';
import { NavLink, Outlet } from 'react-router';
import Brand from './Brand.jsx';
import ProfileMenu from './ProfileMenu.jsx';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: House },
  { to: '/tasks', label: 'Tasks', icon: CircleCheck },
  { to: '/lists', label: 'Lists', icon: List },
  { to: '/notes', label: 'Notes', icon: StickyNote },
  { to: '/rewards', label: 'Rewards', icon: Award },
];

// Laptop: menu on the left. Phone: the same menu becomes a bar at the bottom.
export default function AppLayout() {
  return (
    <div className="min-h-dvh bg-paper md:flex">
      <aside className="z-20 bg-deep text-white max-md:fixed max-md:inset-x-0 max-md:bottom-0 md:sticky md:top-0 md:h-dvh md:w-60 md:shrink-0 md:px-4 md:py-7">
        <div className="px-3 pb-6 max-md:hidden">
          <Brand />
        </div>
        <nav aria-label="Main" className="flex max-md:justify-around max-md:px-1 max-md:py-2 md:flex-col md:gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center rounded-lg max-md:min-w-16 max-md:flex-col max-md:gap-0.5 max-md:py-1.5 max-md:text-[13px] md:min-h-12 md:gap-3 md:px-3 ${
                  isActive ? 'font-semibold max-md:text-amber md:bg-[#28594f]' : 'font-medium hover:bg-[#1b5148]'
                }`
              }
            >
              <Icon size={22} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex items-center border-line px-5 py-2.5 max-md:bg-deep max-md:text-white md:border-b md:bg-white md:px-12">
          <div className="md:hidden">
            <Brand />
          </div>
          <ProfileMenu />
        </header>
        <main className="px-5 pt-6 pb-28 md:px-12 md:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}