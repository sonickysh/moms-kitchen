import { useState } from 'react';
import type { Item } from '../../types/menu';
import { formatPrice } from '../../lib/format';
import { buildOrderMessage, buildAskMessage, copyMessage } from '../../lib/messenger';
import OrderSheet from '../order/OrderSheet';

export default function MenuCard({ item }: { item: Item }) {
  const [variantId, setVariantId] = useState(item.variants?.[0]?.id);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const variant = item.variants?.find((v) => v.id === variantId);
  const sizes = variant?.sizes ?? item.sizes ?? [];
  const size = sizes[sizeIdx];

  // A flavor's own photo wins; otherwise fall back to the item's first photo.
  const photo = variant?.image ?? item.images[0];
  const photoAlt = variant ? `${item.name} (${variant.name})` : item.name;

  const message = item.available
    ? buildOrderMessage(item, variant, size)
    : buildAskMessage(item);

  async function handleOrder() {
    // Copy first, inside the tap, then show the sheet.
    const ok = await copyMessage(message);
    setCopied(ok);
    setSheetOpen(true);
  }

  return (
    <article
      id={item.id}
      className="flex h-full scroll-mt-32 flex-col overflow-hidden rounded-card bg-white shadow-sm ring-1 ring-ink/10"
    >
      <div className="relative aspect-square shrink-0 bg-calamansi/20">
        {photo ? (
          <img
            key={photo}
            src={photo}
            alt={photoAlt}
            loading="lazy"
            className="h-full w-full object-cover"
            style={{ objectPosition: '50% 35%' }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-ink/50">
            Photo coming soon
          </div>
        )}
        {!item.available && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-cream">
            Sold out / Ask availability
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-xl font-bold">{item.name}</h3>
          <p className="mt-1 text-sm text-ink/80">{item.description}</p>
        </div>

        {item.variants && (
          <div role="group" aria-label={`${item.name} flavors`} className="flex flex-wrap gap-2">
            {item.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={v.id === variantId}
                onClick={() => {
                  setVariantId(v.id);
                  setSizeIdx(0);
                }}
                className={`min-h-10 rounded-full px-4 text-sm font-semibold ring-1 ${
                  v.id === variantId
                    ? 'bg-leaf text-white ring-leaf'
                    : 'bg-white text-ink ring-ink/20'
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
        )}

        {sizes.length > 1 ? (
          <div role="group" aria-label={`${item.name} sizes`} className="flex flex-wrap gap-2">
            {sizes.map((s, i) => (
              <button
                key={s.label}
                type="button"
                aria-pressed={i === sizeIdx}
                onClick={() => setSizeIdx(i)}
                className={`min-h-11 rounded-xl px-3 text-left text-sm ring-1 ${
                  i === sizeIdx ? 'bg-calamansi/30 ring-brand' : 'bg-white ring-ink/20'
                }`}
              >
                <span className="font-semibold">{s.label}</span>
                <span className="block text-xs">
                  {formatPrice(s.price)}
                  {s.serves ? ` · serves ${s.serves}` : ''}
                </span>
              </button>
            ))}
          </div>
        ) : (
          size && (
            <p className="self-start rounded-xl bg-calamansi/20 px-3 py-2 text-sm">
              <span className="font-semibold">{size.label}</span>
              <span className="text-ink/80"> · {formatPrice(size.price)}</span>
              {size.serves ? <span className="text-ink/80"> · serves {size.serves}</span> : null}
            </p>
          )
        )}

        {/* Pinned to the bottom so every card lines up */}
        <div className="mt-auto flex flex-col gap-2 pt-2">
          <div className="space-y-1 text-xs text-ink/70">
            {item.allergens.length > 0 && <p>Contains: {item.allergens.join(', ')}</p>}
            <p>Lead time: {item.leadTime}</p>
          </div>

          <button
            type="button"
            onClick={handleOrder}
            className="mt-2 min-h-12 rounded-xl bg-brand px-4 font-bold text-white"
          >
            {item.available ? 'Order this on Messenger' : 'Ask availability'}
          </button>
        </div>
      </div>

      {sheetOpen && (
        <OrderSheet message={message} copied={copied} onClose={() => setSheetOpen(false)} />
      )}
    </article>
  );
}