import { Link } from 'react-router';

export default function Brand({ dark = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect x="4" y="8" width="7" height="19" rx="1.5" className="fill-coral" />
        <rect x="13" y="4" width="7" height="23" rx="1.5" className={dark ? 'fill-[#2b8fa3]' : 'fill-aqua'} />
        <rect
          x="22" y="9" width="7" height="18" rx="1.5"
          className="origin-[25px_27px] -rotate-12 animate-tip fill-amber"
        />
        <rect x="1" y="27" width="32" height="4" rx="2" className={dark ? 'fill-deep' : 'fill-white'} />
      </svg>
      <span className="relative">
        mindshelf
        <span
          className={`absolute -top-1 left-full ml-1 font-sans text-[10px] leading-none max-md:text-[9px] font-normal tracking-normal whitespace-nowrap ${dark ? 'text-muted' : 'text-white/60'}`}
        >
          <span className="sr-only">version </span>
          {__APP_VERSION__}
        </span>
      </span>
    </Link>
  );
}