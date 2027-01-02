import { useId, useState } from 'react';

export default function Field({ label, hint, type = 'text', ...props }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';

  return (
    <div>
      <label htmlFor={id} className="block text-[15px] font-medium">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type={isPassword && visible ? 'text' : type}
          aria-describedby={hint && `${id}-hint`}
          className={`min-h-12 w-full rounded-lg border border-field bg-white px-3.5 ${isPassword ? 'pr-20' : ''}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-1 px-3 text-[15px] font-semibold text-teal"
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-[15px] text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}