import { Link } from 'react-router-dom';
import { messengerUrl, telUrl } from '../../lib/messenger';

export default function StickyBottomBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1.7fr_1fr] gap-2 border-t border-ink/10 bg-cream px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <Link
        to="/menu"
        className="flex min-h-12 items-center justify-center rounded-xl font-semibold ring-1 ring-ink/20"
      >
        Menu
      </Link>
      <a
        href={messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white"
      >
        Order on Messenger
      </a>
      <a
        href={telUrl}
        className="flex min-h-12 items-center justify-center rounded-xl font-semibold ring-1 ring-ink/20"
      >
        Call
      </a>
    </nav>
  );
}