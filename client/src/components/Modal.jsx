import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

// The browser's own <dialog> keeps keyboard focus inside and closes on Esc
export default function Modal({ label, header, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onMouseDown={(event) => event.target === ref.current && onClose()}
      className="m-auto w-[min(450px,calc(100%-32px))] animate-card rounded-2xl bg-white text-ink shadow-2xl backdrop:bg-deep/40 backdrop:backdrop-blur-[9px]"
    >
      <div className="grid gap-4 p-6 sm:px-9 sm:py-7">
        <div className="flex items-center justify-between">
          {header}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2.5 ml-auto grid size-11 place-items-center rounded-lg hover:bg-mist"
          >
            <X aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}