import data from '../../data/menu.json';
import type { MenuData } from '../../types/menu';
import OrderButton from '../order/OrderButton';
import { Link } from 'react-router-dom';

const { business } = data as unknown as MenuData;

export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-card bg-calamansi/25 px-5 py-12 text-center">
      {/* Replace with a real hero photo later: <img src="/images/hero.webp" ... fetchPriority="high" /> */}
      <p className="text-sm font-bold uppercase tracking-wide text-leaf">
        Homemade in {business.location}
      </p>
      <h1 className="mt-2 text-4xl font-bold leading-tight text-brand sm:text-5xl">
        {business.name}
      </h1>
      <p className="mx-auto mt-3 max-w-md text-lg">{business.tagline}</p>
      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <OrderButton className="w-full sm:w-auto" />
        <Link
          to="/menu"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-xl px-6 font-bold ring-1 ring-ink/30 sm:w-auto"
        >
          See the menu
        </Link>
      </div>
    </section>
  );
}