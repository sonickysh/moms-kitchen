import { useState } from 'react';
import { copyMessage } from '../../lib/messenger';

const TEMPLATE = [
  "Hi! I'd like to order:",
  'Items + sizes/variants:',
  'Pickup/Delivery:',
  'Date/time needed:',
  'Name:',
  'Contact number:',
  'Notes/allergies:',
].join('\n');

export default function OrderTemplate() {
  const [status, setStatus] = useState('');

  async function handleCopy() {
    const ok = await copyMessage(TEMPLATE);
    setStatus(ok ? 'Copied. Paste it in Messenger.' : 'Could not copy. Please select the text and copy it.');
    window.setTimeout(() => setStatus(''), 3000);
  }

  return (
    <div className="rounded-card bg-white p-4 ring-1 ring-ink/10">
      <pre className="whitespace-pre-wrap text-sm">{TEMPLATE}</pre>
      <button
        type="button"
        onClick={handleCopy}
        className="mt-4 min-h-12 w-full rounded-xl bg-leaf px-5 font-semibold text-white"
      >
        Copy order message
      </button>
      {status && (
        <p role="status" aria-live="polite" className="mt-2 text-center text-xs font-semibold text-leaf">
          {status}
        </p>
      )}
    </div>
  );
}