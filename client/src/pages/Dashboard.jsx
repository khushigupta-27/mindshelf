import { useAuth } from '../context/AuthContext.jsx';

function greeting(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const { user } = useAuth();
  const now = new Date();

  return (
    <>
      <h1 className="text-3xl md:text-[44px]">
        {greeting(now.getHours())}, {user.name.split(' ')[0]}
      </h1>
      <p className="mt-2 text-muted">
        {now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
      </p>
      <section className="mt-9 max-w-2xl rounded-xl bg-mist p-7">
        <h2 className="text-2xl">Your shelf is ready</h2>
        <p className="mt-2">Tasks arrive in version 0.2.0. Once you add some, today&apos;s focus shows up here.</p>
      </section>
    </>
  );
}