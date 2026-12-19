import { messengerUrl } from '../../lib/messenger';

type Props = {
  label?: string;
  variant?: 'primary' | 'light';
  className?: string;
};

export default function OrderButton({
  label = 'Order on Messenger',
  variant = 'primary',
  className = '',
}: Props) {
  const styles =
    variant === 'primary'
      ? 'bg-brand text-white'
      : 'bg-cream text-brand ring-1 ring-brand';

  return (
    <a
      href={messengerUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 font-bold ${styles} ${className}`}
    >
      {label}
    </a>
  );
}