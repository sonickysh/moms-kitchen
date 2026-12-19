import data from '../data/menu.json';
import type { MenuData } from '../types/menu';
import { messengerUrl, telUrl, smsUrl } from '../lib/messenger';

const { business } = data as unknown as MenuData;

const buttonBase = 'flex min-h-12 items-center justify-center rounded-xl px-6 font-bold';

export default function Contact() {
  return (
    <>
      <h1 className="text-3xl font-bold">Contact us</h1>
      <p className="mt-2 text-ink/80">Messenger is the fastest way to order. We reply as soon as we can.</p>

      <div className="mt-6 grid gap-3 sm:max-w-md">
        <a
          href={messengerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonBase} bg-brand text-white`}
        >
          Order on Messenger
        </a>
        <a href={telUrl} className={`${buttonBase} ring-1 ring-ink/30`}>
          Call {business.phone}
        </a>
        <a href={smsUrl} className={`${buttonBase} ring-1 ring-ink/30`}>
          Send a text
        </a>
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-card bg-white p-4 ring-1 ring-ink/10">
          <dt className="text-xs font-bold uppercase tracking-wide text-leaf">Location & service area</dt>
          <dd className="mt-1 font-semibold">{business.location}</dd>
          <dd className="text-sm text-ink/80">{business.delivery}</dd>
        </div>
        <div className="rounded-card bg-white p-4 ring-1 ring-ink/10">
          <dt className="text-xs font-bold uppercase tracking-wide text-leaf">Hours</dt>
          <dd className="mt-1 font-semibold">{business.hours}</dd>
          <dd className="text-sm text-ink/80">{business.leadTime}</dd>
        </div>
        <div className="rounded-card bg-white p-4 ring-1 ring-ink/10 sm:col-span-2">
          <dt className="text-xs font-bold uppercase tracking-wide text-leaf">Payment</dt>
          <dd className="mt-1 font-semibold">{business.payments.join(' · ')}</dd>
        </div>
      </dl>
    </>
  );
}