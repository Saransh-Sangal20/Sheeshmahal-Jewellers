import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Award, Users, Heart, Gem, ArrowRight, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import about from "../assets/about.jpeg";
import about2 from "../assets/about2.jpeg";
import Seo from "@/components/Seo";

export const AboutPage = () => {
  const values = [
    {
      icon: Award,
      title: "Hallmarked Gold Jewellery",
      description:
        "We offer BIS hallmarked gold jewellery ensuring purity, authenticity, and long-term value.",
    },
    {
      icon: Gem,
      title: "100% Gold Buyback Guarantee",
      description:
        "Get complete value assurance with our trusted gold buyback policy.",
    },
    {
      icon: Heart,
      title: "Easy Exchange and Upgrade",
      description:
        "Exchange old jewellery and upgrade to new designs effortlessly.",
    },
    {
      icon: Users,
      title: "Custom Jewellery Designs",
      description:
        "Our expert staff provides personalized guidance to help you find the perfect piece.",
    },
  ];

  const milestones = [
    { value: "50+", label: "Years in Varanasi" },
    { value: "BIS 916", label: "Hallmarked Purity" },
    { value: "100%", label: "Buyback Assurance" },
  ];

  return (
    <div className="bg-stone-50 min-h-screen" data-testid="about-page">
      <Seo
        title="About Sheeshmahal Jewellers in Varanasi"
        description="Learn about Sheeshmahal Jewellers, a trusted jewellery shop in Varanasi near Rani Sati Mandir specializing in gold and diamond jewellery."
        keywords={[
          "Sheeshmahal Jewellers",
          "jewellery shop in Varanasi",
          "gold jewellery Varanasi",
          "diamond jewellery Varanasi",
        ]}
        image={about}
        imageAlt="Sheeshmahal Jewellers showroom in Varanasi"
      />
      {/* Hero */}
      <section
        className="relative min-h-[45vh] sm:min-h-[56vh] max-h-[620px] flex items-center overflow-hidden"
        aria-labelledby="about-hero-title"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={about}
            alt="Sheeshmahal Jewellers Showroom in Varanasi"
            className="w-full h-full object-cover object-[center_15%]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-900/65 to-stone-950/80" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center py-14 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-amber-400/30 px-4 py-1.5 uppercase tracking-[0.25em] text-xs text-amber-300 font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Our Story
            </span>

            <h1
              id="about-hero-title"
              className="font-serif text-4xl md:text-5xl text-white font-semibold mb-4"
            >
              About Sheeshmahal <span className="text-amber-400">Jewellers</span>
            </h1>

            <p className="text-stone-200 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Rooted in the heart of Varanasi, we craft jewellery that blends tradition, elegance, and timeless beauty for generations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-20 md:py-28 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-stone-200 shadow-lg">
                <img
                  src={about2}
                  alt="Sheeshmahal Jewellers showroom interior in Varanasi near Rani Sati Mandir"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="uppercase tracking-[0.28em] text-xs text-amber-600 font-semibold mb-3 block">
                Since Generations
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-semibold mb-6">
                Crafting Precious Memories
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  For over 50 years, Sheeshmahal Jewellers has been a trusted name in fine gold, silver, and diamond jewellery in Varanasi, blending timeless craftsmanship with modern elegance.
                </p>
                <p>
                  Located at Sheeshmahal Chauraha, near Rani Sati Mandir, our showroom has been part of countless weddings, celebrations, and cherished moments across generations. Every piece we create reflects the rich heritage of Varanasi, crafted by skilled artisans who transform precious metals and gemstones into timeless works of art.
                </p>
              </div>

              {/* Milestones */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 my-8">
                {milestones.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white border border-stone-200/80 p-3 sm:p-4 text-center shadow-sm"
                  >
                    <p className="font-serif text-lg sm:text-2xl font-semibold text-amber-600">
                      {item.value}
                    </p>
                    <p className="text-[10px] sm:text-xs text-stone-500 mt-1 leading-tight">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  className="rounded-full bg-stone-900 text-white hover:bg-amber-600 px-7 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300"
                >
                  <Link to="/gallery">
                    Explore Collection
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 px-7 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300"
                >
                  <Link to="/location">
                    <MapPin className="mr-2 w-4 h-4 text-amber-600 group-hover:text-white transition-colors" />
                    Find Showroom
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="uppercase tracking-[0.28em] text-xs text-amber-600 font-semibold mb-3 block">
              Our Values
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-semibold">
              What Sets Us Apart
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-stone-50/70 border border-stone-200/80 shadow-sm hover:bg-white hover:border-amber-300 hover:shadow-lg transition-all duration-300"
                data-testid={`value-card-${index}`}
              >
                <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-stone-900 flex items-center justify-center shadow-sm">
                  <value.icon className="w-7 h-7 text-amber-400" />
                </div>
                <h3 className="font-serif text-xl text-stone-900 font-semibold mb-3">
                  {value.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise Section */}
      <section className="py-14 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-12 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-stone-900 px-5 py-12 sm:px-8 sm:py-16 md:px-16 md:py-20 text-center shadow-xl border border-stone-800"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-white font-semibold mb-6">
              Our <span className="text-amber-400">Promise</span> to You
            </h2>
            <p className="text-stone-300 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
              At Sheeshmahal Jewellers, a trusted name for gold, silver and diamond jewellery in Varanasi, we promise purity, authenticity, and exceptional craftsmanship. Every piece reflects timeless elegance, blending tradition with lasting value.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
