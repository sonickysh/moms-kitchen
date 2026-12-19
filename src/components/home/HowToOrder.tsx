const steps = [
  { title: 'Pick your treats', text: 'Browse the menu and choose sizes or flavors.' },
  { title: 'Message us', text: 'Tap "Order on Messenger" and send your items, date and name.' },
  { title: 'We confirm', text: 'We check availability and send the total.' },
  { title: 'Pay & pick up', text: 'Pay by GCash, Maya or cash, then pick up or get it delivered.' },
];

export default function HowToOrder() {
  return (
    <section className="mt-10" aria-labelledby="how-heading">
      <h2 id="how-heading" className="text-2xl font-bold">
        How to order
      </h2>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-card bg-white p-4 ring-1 ring-ink/10">
            <span
              aria-hidden
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-bold text-white"
            >
              {i + 1}
            </span>
            <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
            <p className="mt-1 text-sm text-ink/80">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}