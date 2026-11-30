import Accordion from '../ui/Accordion';
import { faqItems } from '@/data/faq';

export default function FaqSection() {
  return (
    <section id="faq" className="py-20">
      <div className="mx-auto max-w-container px-6 max-w-2xl">
        <h2 className="text-h2-sm md:text-h2 font-light text-light-text dark:text-white mb-12">Frequently asked</h2>
        <Accordion items={faqItems} />
      </div>
    </section>
  );
}
