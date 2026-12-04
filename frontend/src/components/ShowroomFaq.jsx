import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import LiningNumbers from "@/components/LiningNumbers";

const FAQ_ITEMS = [
  {
    q: "Is your gold jewellery BIS Hallmarked?",
    a: "Yes. All our gold jewellery is BIS Hallmarked for verified purity and comes with transparent billing and full weight/karat clarity.",
  },
  {
    q: "Do you offer old gold exchange and buyback?",
    a: "We offer a 100% Gold Buyback Guarantee and an effortless exchange & upgrade policy so you can upgrade to new designs with complete confidence.",
  },
  {
    q: "Can I order custom bridal or heritage jewellery designs?",
    a: "Absolutely. Visit our showroom near Rani Sati Mandir or share a reference via WhatsApp—our master artisans craft bespoke bridal sets, necklaces, rings, and family heirlooms.",
  },
  {
    q: "What are your showroom hours in Varanasi?",
    a: "We are open Monday to Saturday from 10:00 AM to 9:00 PM, and on Sundays from 10:00 AM to 6:00 PM at Sheeshmahal Chauraha, Nati Imli.",
  },
];

export const ShowroomFaq = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white" aria-labelledby="faq-title">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="uppercase tracking-[0.28em] text-xs font-semibold text-amber-600 mb-3 block">
            Showroom Guide
          </span>
          <h2 id="faq-title" className="font-serif text-3xl md:text-4xl text-stone-900 font-semibold">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-500 mt-3 text-sm md:text-base max-w-xl mx-auto">
            Everything you need to know about purity, customisation, and visiting Sheeshmahal Jewellers.
          </p>
        </motion.div>

        <AccordionPrimitive.Root type="single" collapsible className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <AccordionPrimitive.Item
              key={idx}
              value={`faq-${idx}`}
              className="rounded-2xl border border-stone-200/80 bg-stone-50/70 px-6 transition-colors data-[state=open]:bg-white data-[state=open]:border-amber-300 data-[state=open]:shadow-sm"
            >
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="flex w-full items-center justify-between py-5 text-left font-serif text-base md:text-lg font-medium text-stone-900 transition-colors hover:text-amber-700 [&[data-state=open]>svg]:rotate-180 [&[data-state=open]>svg]:text-amber-600">
                  <span>
                    <LiningNumbers text={item.q} />
                  </span>
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-stone-500 transition-transform duration-300 ml-4" />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="overflow-hidden text-sm text-stone-600 leading-relaxed data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <div className="pb-5 pt-0.5">{item.a}</div>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      </div>
    </section>
  );
};

export default ShowroomFaq;
