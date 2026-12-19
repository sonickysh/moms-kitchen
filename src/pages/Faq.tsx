import { Link } from 'react-router-dom';
import data from '../data/menu.json';
import type { MenuData } from '../types/menu';
import Accordion from '../components/ui/Accordion';
import type { AccordionEntry } from '../components/ui/Accordion';
import OrderTemplate from '../components/order/OrderTemplate';
import OrderButton from '../components/order/OrderButton';

const { business } = data as unknown as MenuData;

const entries: AccordionEntry[] = [
  {
    id: 'lead-time',
    question: 'How far ahead should I order?',
    answer: `${business.leadTime}. Bigger orders (bilao, party trays) may need more notice, so message us early.`,
  },
  {
    id: 'cutoff',
    question: 'Is there an order cutoff?',
    answer: 'Orders for the next day must be sent before 5pm.',
  },
  {
    id: 'delivery',
    question: 'Do you offer pickup or delivery?',
    answer: `${business.delivery}. Delivery fees depend on your location, so ask us in Messenger.`,
  },
  {
    id: 'payment',
    question: 'How do I pay?',
    answer: `We accept ${business.payments.join(', ')}. We confirm your total in Messenger before you pay.`,
  },
  {
    id: 'allergens',
    question: 'What about allergens?',
    answer:
      'Each menu item lists what it contains. Our kitchen handles egg, dairy, gluten, shellfish and nuts, so tell us about any allergies in your message.',
  }
];

export default function Faq() {
  return (
    <>
      <h1 className="text-3xl font-bold">How to order & FAQ</h1>
      <p className="mt-2 text-ink/80">
        There's no cart or checkout. You message us, we confirm, you pay, and you pick up or get it delivered.
      </p>

      <section className="mt-8" aria-labelledby="template-heading">
        <h2 id="template-heading" className="text-2xl font-bold">
          Order message template
        </h2>
        <p className="mb-3 mt-1 text-sm text-ink/80">Copy this, fill it in, and send it in Messenger.</p>
        <OrderTemplate />
        <OrderButton className="mt-4 w-full" />
      </section>

      <section className="mt-10" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="mb-4 text-2xl font-bold">
          Frequently asked questions
        </h2>
        <Accordion entries={entries} />
      </section>

      <p className="mt-8 text-center text-sm">
        Still have questions?{' '}
        <Link to="/contact" className="font-semibold text-brand underline">
          Contact us
        </Link>
      </p>
    </>
  );
}