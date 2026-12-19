import { useEffect } from 'react';
import { messengerUrl } from '../../lib/messenger';

type Props = {
  message: string;
  copied: boolean;
  onClose: () => void;
};

export default function OrderSheet({ message, copied, onClose }: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-sheet-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-card bg-cream p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-card"
      >
        <h2 id="order-sheet-title" className="text-2xl font-bold">
          {copied ? 'Your order message is copied' : 'Copy your order message'}
        </h2>

        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-ink/80">
          <li>Tap <strong>Open Messenger</strong> below.</li>
          <li>Tap the message box, hold, and choose <strong>Paste</strong>.</li>
          <li>Fill in the blanks (date, name, contact) and send.</li>
        </ol>

        <label htmlFor="order-sheet-message" className="mt-4 block text-xs font-bold uppercase tracking-wide text-leaf">
          {copied ? 'Copied message' : 'Tap the box, select all, and copy'}
        </label>
        <textarea
          id="order-sheet-message"
          readOnly
          rows={7}
          value={message}
          onFocus={(e) => e.currentTarget.select()}
          className="mt-1 w-full resize-none rounded-xl bg-white p-3 text-sm ring-1 ring-ink/15"
        />

        <a
          href={messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          autoFocus
          className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-brand px-4 font-bold text-white"
        >
          Open Messenger
        </a>
        <button
          type="button"
          onClick={onClose}
          className="mt-2 min-h-11 w-full rounded-xl text-sm font-semibold text-ink/70 underline"
        >
          Close
        </button>
      </div>
    </div>
  );
}