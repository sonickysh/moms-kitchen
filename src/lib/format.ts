export function formatPrice(price: number | null): string {
  if (price === null) return 'Message for price';
  return `₱${price.toLocaleString('en-PH')}`;
}