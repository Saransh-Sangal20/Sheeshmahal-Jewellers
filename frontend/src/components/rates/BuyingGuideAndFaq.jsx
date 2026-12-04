import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown, ShieldCheck, CalendarDays, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import LiningNumbers from "@/components/LiningNumbers";
import { formatFullDate, formatINR, PURITY_CONFIG, PURITY_ORDER } from "@/services/bullionRates";

export const BuyingGuideAndFaq = ({ today }) => {
  const rate22k10g = today?.["22K"] || 0;
  const exampleMaking = Math.round(rate22k10g * 0.12);
  const exampleGst = Math.round((rate22k10g + exampleMaking) * 0.03);
  const exampleTotal = rate22k10g + exampleMaking + exampleGst;

  const formattedDate = today?.date ? formatFullDate(today.date) : "today";

  const faqs = [
    {
      q: "What is today's gold and silver rate in Varanasi?",
      a: `As of ${formattedDate}, the live Varanasi rate at Sheeshmahal Jewellers is ${formatINR(
        today?.["24K"]
      )} per 10 g for 24K, ${formatINR(today?.["22K"])} for 22K, ${formatINR(
        today?.["18K"]
      )} for 18K, ${formatINR(today?.["14K"])} for 14K, and ${formatINR(
        today?.silverKg
      )} per kg for pure silver. Rates update live throughout market hours.`,
    },
    {
      q: "What is the 22 carat gold rate in Varanasi today?",
      a: `Today's 22K (916) hallmarked gold rate in Varanasi is ${formatINR(
        today?.["22K"]
      )} per 10 grams (${formatINR(
        today ? Math.round(today["22K"] / 10) : 0
      )} per gram). 22K is the preferred purity for bridal sets, bangles, and everyday heirloom jewellery.`,
    },
    {
      q: "What is the 18 carat gold rate in Varanasi today?",
      a: `Today's 18K (750) gold rate in Varanasi is ${formatINR(
        today?.["18K"]
      )} per 10 grams (${formatINR(
        today ? Math.round(today["18K"] / 10) : 0
      )} per gram). 18K offers higher durability and is widely used for diamond-studded rings, earrings, and pendants.`,
    },
    {
      q: "What is the 14 carat gold price in Varanasi?",
      a: `Today's 14K (585) gold rate in Varanasi is ${formatINR(
        today?.["14K"]
      )} per 10 grams. It blends 58.5% pure gold with alloy metals for strong daily-wear resilience at an accessible budget.`,
    },
    {
      q: "वाराणसी में आज सोने और चांदी का भाव क्या है?",
      a: `आज वाराणसी में शीशमहल ज्वैलर्स पर 24 कैरेट सोने का भाव ${formatINR(
        today?.["24K"]
      )} प्रति 10 ग्राम, 22 कैरेट का भाव ${formatINR(
        today?.["22K"]
      )} प्रति 10 ग्राम, 18 कैरेट का भाव ${formatINR(
        today?.["18K"]
      )} प्रति 10 ग्राम और चांदी का भाव ${formatINR(
        today?.silverKg
      )} प्रति किलोग्राम है।`,
    },
    {
      q: "Why does the gold and silver rate in Varanasi change every day?",
      a: "Precious metal rates fluctuate continuously based on global spot bullion prices (XAU/XAG), the USD-to-INR exchange rate, India import duties, and seasonal festive or wedding demand in the Varanasi Sarafa market.",
    },
    {
      q: "Why is the final jewellery price higher than today's bullion rate?",
      a: "Bullion rates reflect only the raw metal value. Final showroom billing includes craftsmanship making charges (depending on hand-crafted or machine-made intricacy), BIS HUID hallmarking charges, any studded gemstones, and 3% GST.",
    },
    {
      q: "How much GST is charged on gold and silver jewellery?",
      a: "Under Indian GST regulations, 3% GST is applied to the combined value of the gold/silver metal and the making charges. Making charges themselves are transparently itemized on your Sheeshmahal Jewellers invoice.",
    },
  ];

  return (
    <div className="space-y-14 sm:space-y-16 py-6">
      {/* 1. How Final Jewellery Price Is Calculated */}
      <section className="rounded-3xl bg-white border border-stone-200/80 p-6 sm:p-8 lg:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="uppercase tracking-[0.26em] text-xs text-amber-600 font-semibold block">
              Transparent Billing
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-stone-900 font-semibold">
              How Your Final Jewellery Price Is Calculated
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              A clear jewellery bill has four components: the live value of the gold or silver weight, craftsmanship making charges, 3% GST, and the nominal BIS hallmarking fee.
            </p>
            <div className="rounded-2xl bg-stone-50 border border-stone-200/70 px-4 py-3.5 text-sm font-medium text-stone-900">
              Final Price = (Gold Rate &times; Weight) + Making Charge + 3% GST on both
            </div>
            <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
              Machine-made chains typically carry lower making charges, while intricate Kundan, Polki, or bridal handcrafted necklaces reflect artisan time and detailing.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-stone-900 text-white p-6 shadow-lg border border-stone-800 font-num">
              <p className="text-xs text-amber-400 font-medium mb-4">
                Live Example: 10 g 22K chain at 12% making
              </p>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-stone-300">
                  <span>
                    Gold (10 g &times; {formatINR(Math.round(rate22k10g / 10))})
                  </span>
                  <span className="font-medium text-white">{formatINR(rate22k10g)}</span>
                </div>
                <div className="flex justify-between text-stone-300">
                  <span>Making charge (12%)</span>
                  <span className="font-medium text-white">{formatINR(exampleMaking)}</span>
                </div>
                <div className="flex justify-between text-stone-300 pb-3 border-b border-stone-700">
                  <span>GST 3%</span>
                  <span className="font-medium text-white">{formatINR(exampleGst)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-1">
                  <span className="font-semibold text-white">Total Estimate</span>
                  <span className="font-num text-2xl font-bold text-amber-400">
                    {formatINR(exampleTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 24K vs 22K vs 18K vs 14K Comparison */}
      <section aria-labelledby="purity-guide-heading">
        <div className="mb-5">
          <span className="uppercase tracking-[0.26em] text-xs text-amber-600 font-semibold mb-2 block">
            Purity Guide
          </span>
          <h2
            id="purity-guide-heading"
            className="font-serif text-2xl sm:text-3xl text-stone-900 font-semibold"
          >
            <LiningNumbers text="24K vs 22K vs 18K vs 14K: Which Gold Should You Buy?" />
          </h2>
        </div>

        <div className="rounded-3xl bg-white border border-stone-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse font-num">
              <thead>
                <tr className="bg-stone-100/90 border-b border-stone-200 text-xs uppercase tracking-wider text-stone-600">
                  <th className="py-4 px-5 font-semibold">Purity</th>
                  <th className="py-4 px-5 font-semibold">Gold Content</th>
                  <th className="py-4 px-5 font-semibold">Hallmark</th>
                  <th className="py-4 px-5 font-semibold">Colour</th>
                  <th className="py-4 px-5 font-semibold">Durability</th>
                  <th className="py-4 px-5 font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {PURITY_ORDER.map((purity) => {
                  const cfg = PURITY_CONFIG[purity];
                  return (
                    <tr key={purity} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-4 px-5 font-semibold text-amber-700">
                        {cfg.shortLabel}
                      </td>
                      <td className="py-4 px-5 text-stone-800">{cfg.content}</td>
                      <td className="py-4 px-5 font-mono text-xs text-stone-700">
                        {cfg.hallmark}
                      </td>
                      <td className="py-4 px-5 text-stone-700">{cfg.colour}</td>
                      <td className="py-4 px-5 text-stone-700">{cfg.durability}</td>
                      <td className="py-4 px-5 text-stone-700">{cfg.bestFor}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. BIS Hallmark Guide + Best Time to Buy in Varanasi */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-stone-200/80 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-stone-900 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
            </div>
            <h3 className="font-serif text-xl sm:text-2xl text-stone-900 font-semibold">
              How to Check BIS Hallmark &amp; HUID Before You Buy
            </h3>
          </div>
          <ol className="space-y-3 text-sm text-stone-600 leading-relaxed list-decimal list-inside">
            <li>
              <strong className="text-stone-900">BIS logo:</strong> Look for the triangular Bureau of Indian Standards purity mark.
            </li>
            <li>
              <strong className="text-stone-900">Purity grade:</strong> Clearly stamped fineness such as{" "}
              <span className="font-medium text-stone-800">22K916</span> for 22-carat gold.
            </li>
            <li>
              <strong className="text-stone-900">HUID:</strong> A unique 6-character alphanumeric code laser-stamped on every piece.
            </li>
            <li>
              <strong className="text-stone-900">Verify:</strong> Enter the HUID in the official BIS CARE mobile app to verify purity, weight, and jeweller registration.
            </li>
          </ol>
          <p className="text-xs text-stone-500 mt-5 pt-4 border-t border-stone-100">
            Every hallmarked gold piece at Sheeshmahal Jewellers includes full purity assurance and 100% buyback transparency.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-stone-200/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-stone-900 flex items-center justify-center flex-shrink-0">
                <CalendarDays className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-stone-900 font-semibold">
                Best Time to Buy Gold in Varanasi
              </h3>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed mb-4">
              Jewellery demand in Varanasi peaks around{" "}
              <strong className="text-stone-900">Dhanteras</strong>,{" "}
              <strong className="text-stone-900">Akshaya Tritiya</strong>, and the winter &amp; spring wedding seasons, when counter premiums often firm up.
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              Booking your bridal set a few weeks ahead—or purchasing on a dip shown in the Varanasi price trend chart above—helps lock in better value and customisation lead time.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-stone-100">
            <Button
              asChild
              variant="outline"
              className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 text-xs uppercase tracking-widest font-semibold transition-all duration-300"
            >
              <Link to="/contact">
                Book a Showroom Consultation
                <ArrowRight className="w-3.5 h-3.5 ml-2 text-amber-600 group-hover:text-white transition-colors" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <section aria-labelledby="rates-faq-heading">
        <div className="mb-6">
          <span className="uppercase tracking-[0.26em] text-xs text-amber-600 font-semibold mb-2 block">
            Common Questions
          </span>
          <h2
            id="rates-faq-heading"
            className="font-serif text-2xl sm:text-3xl text-stone-900 font-semibold"
          >
            FAQs on Gold &amp; Silver Rates in Varanasi
          </h2>
        </div>

        <AccordionPrimitive.Root type="single" collapsible defaultValue="rate-faq-0" className="space-y-3">
          {faqs.map((item, idx) => (
            <AccordionPrimitive.Item
              key={idx}
              value={`rate-faq-${idx}`}
              className="rounded-2xl border border-stone-200/80 bg-white px-5 sm:px-6 transition-colors data-[state=open]:border-amber-300 data-[state=open]:shadow-sm"
            >
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="flex w-full items-center justify-between py-4 sm:py-5 text-left font-serif text-base sm:text-lg font-medium text-stone-900 transition-colors hover:text-amber-700 [&[data-state=open]>svg]:rotate-180 [&[data-state=open]>svg]:text-amber-600">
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
      </section>
    </div>
  );
};

export default BuyingGuideAndFaq;
