import data from '../data/menu.json';
import type { MenuData, Category } from '../types/menu';
import MenuCard from '../components/menu/MenuCard';

const { items } = data as unknown as MenuData;

const sections: { id: Category; label: string }[] = [
  { id: 'pasta', label: 'Pasta' },
  { id: 'pinoy delicacies', label: 'Pinoy Delicacies' },
  { id: 'dessert', label: 'Desserts' },
];

export default function Menu() {
  return (
    <>
      <h1 className="text-3xl font-bold">Our Menu</h1>

      <nav
        aria-label="Menu categories"
        className="sticky top-[61px] z-20 -mx-4 mt-3 flex gap-2 overflow-x-auto bg-cream px-4 py-1.5"
      >
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="flex min-h-9 shrink-0 items-center rounded-full px-4 text-sm font-semibold ring-1 ring-ink/20"
          >
            {s.label}
          </a>
        ))}
      </nav>

      {sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-28 pt-6">
          <h2 className="mb-4 text-2xl font-bold">{s.label}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items
              .filter((i) => i.category === s.id)
              .map((i) => (
                <MenuCard key={i.id} item={i} />
              ))}
          </div>
        </section>
      ))}
    </>
  );
}