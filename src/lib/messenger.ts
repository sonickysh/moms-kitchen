import data from '../data/menu.json';
import type { MenuData, Item, Variant, Size } from '../types/menu';

const { business } = data as unknown as MenuData;

export const messengerUrl = `https://m.me/lorrainealethea.robles/`;
export const telUrl = `tel:${business.phone}`;
export const smsUrl = `sms:${business.phone}`;

/** Messenger link that tries to prefill the chat box with the given message. */
export function messengerUrlWithText(message: string): string {
  return `${messengerUrl}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(item: Item, variant?: Variant, size?: Size): string {
  const name = variant ? `${item.name} (${variant.name})` : item.name;
  const sizePart = size ? ` - ${size.label}` : '';
  return [
    "Hi! I'd like to order:",
    `Items + sizes/variants: ${name}${sizePart}`,
    'Pickup/Delivery:',
    'Date/time needed:',
    'Name:',
    'Contact number:',
    'Notes/allergies:',
  ].join('\n');
}

export function buildAskMessage(item: Item): string {
  return `Hi! Is ${item.name} available? `;
}

export async function copyMessage(message: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(message);
    return true;
  } catch {
    return false;
  }
}