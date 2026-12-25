import Hero from '../components/home/Hero';
import InfoStrip from '../components/home/InfoStrip';
import FeaturedRow from '../components/home/FeaturedRow';
import HowToOrder from '../components/home/HowToOrder';
import OrderButton from '../components/order/OrderButton';

export default function Home() {
  return (
    <>
      <Hero />
      <InfoStrip />
      <FeaturedRow />
      <HowToOrder />

      <section className="mt-10 rounded-card bg-brand px-5 py-10 text-center text-white">
        <h2 className="text-3xl font-bold">Hungry? Let's get your order started.</h2>
        <p className="mt-2">Message us on Messenger and we'll take care of the rest.</p>
        <OrderButton variant="light" className="mt-5 w-full sm:w-auto" />
      </section>
    </>
  );
}