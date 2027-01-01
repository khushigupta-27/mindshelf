import { Link, Outlet } from 'react-router';
import Brand from '../components/Brand.jsx';
import Button from '../components/Button.jsx';
import Shelf from '../components/Shelf.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const headline = [
  ['Clear', 'your', 'mind.'],
  ['Shelve', 'it', 'here.'],
];

export default function Landing() {
  const { user } = useAuth();

  return (
    <>
      <div className="flex min-h-dvh flex-col bg-deep text-white">
        <header className="mx-auto flex w-full max-w-300 items-center justify-between px-5 py-4 md:px-8 md:py-6">
          <Brand />
          <nav aria-label="Account" className="flex items-center gap-3 md:gap-6">
            {user ? (
              <Button as={Link} to="/dashboard" variant="light">Open my shelf</Button>
            ) : (
              <>
                <Link to="/login" className="py-3 font-medium whitespace-nowrap">Log in</Link>
                <Button as={Link} to="/signup" variant="light" className="max-md:px-3.5">Sign up</Button>
              </>
            )}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-300 px-5 pt-10 md:px-8">
          <h1 className="text-4xl md:text-6xl">
            {headline.map((words, line) => (
              <span key={line} className="block">
                {words.map((word, i) => (
                  <span
                    key={word}
                    className="mr-[0.22em] inline-block animate-settle"
                    style={{ animationDelay: `${(line * 3 + i) * 0.09}s` }}
                  >
                    {word}{' '}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-xl text-[#d5e6e1]">
            mindshelf keeps your tasks, lists and notes together, and links the ones that belong together.
          </p>
          {!user && (
            <Button as={Link} to="/signup" variant="light" className="mt-8 min-h-14 px-7 text-lg">
              Start your shelf
            </Button>
          )}
        </main>

        <div className="mt-auto">
          <Shelf />
        </div>
      </div>
      <Outlet />
    </>
  );
}