import data from '../../data/menu.json';
import type { MenuData } from '../../types/menu';

const { business } = data as unknown as MenuData;

export default function InfoStrip() {
  const cells = [
    { label: 'Lead time', value: business.leadTime },
    { label: 'Pickup & delivery', value: business.delivery },
    { label: 'Payment', value: business.payments.join(', ') },
  ];

  return (
    <section aria-label="Order info" className="mt-4 grid gap-3 sm:grid-cols-3">
      {cells.map((c) => (
        <div key={c.label} className="rounded-xl bg-white p-4 ring-1 ring-ink/10">
          <h2 className="font-body text-xs font-bold uppercase tracking-wide text-leaf">{c.label}</h2>
          <p className="mt-1 text-sm font-semibold">{c.value}</p>
        </div>
      ))}
    </section>
  );
}