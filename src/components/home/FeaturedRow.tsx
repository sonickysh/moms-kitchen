import { useState } from 'react';
import { Link } from 'react-router-dom';
import data from '../../data/menu.json';
import type { MenuData } from '../../types/menu';

const { items } = data as unknown as MenuData;

function FeaturedPhoto({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  const show = Boolean(src) && !failed;

  return (
    <div className="relative aspect-square shrink-0 overflow-hidden bg-calamansi/20">
      {show ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: '50% 35%' }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-sm text-ink/50">
          Photo coming soon
        </div>
      )}
    </div>
  );
}

export default function FeaturedRow() {
  const featured = items.filter((i) => i.featured);
  if (featured.length === 0) return null;

  return (
    <section className="mt-10" aria-labelledby="featured-heading">
      <h2 id="featured-heading" className="text-2xl font-bold">
        Customer favorites
      </h2>

      <ul className="-mx-4 mt-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-pl-4 px-4 pb-4">
        {featured.map((item) => {
          // Item photo first, then the first flavor's photo (e.g. Puto).
          const photo = item.images[0] ?? item.variants?.[0]?.image;

          return (
            <li key={item.id} className="flex w-60 shrink-0 snap-start">
              <Link
                to={`/menu#${item.id}`}
                aria-label={`${item.name}, view on the menu`}
                className="flex h-full w-full flex-col overflow-hidden rounded-card bg-white shadow-sm ring-1 ring-ink/10 transition-shadow active:shadow-md"
              >
                <FeaturedPhoto key={photo} src={photo} alt="" />

                <div className="p-4">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-ink/80">{item.description}</p>
                </div>
              </Link>
            </li>
          );
        })}
        <li aria-hidden className="w-1 shrink-0" />
      </ul>
    </section>
  );
}