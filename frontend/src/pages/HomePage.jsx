import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Award,
  Gem,
  ShieldCheck,
  Sparkles,
  Phone,
  MapPin,
  PenLine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import ReviewCard from "@/components/ReviewCard";
import JewelleryCard from "@/components/JewelleryCard";
import JewelleryModal from "@/components/JewelleryModal";
import ShowroomFaq from "@/components/ShowroomFaq";
import LiveRatesWidget from "@/components/LiveRatesWidget";
import about2 from "@/assets/about2.jpeg";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1737515046830-1680d82e043c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBicmlkYWwlMjBqZXdlbGxlcnklMjBzZXQlMjBtb2RlbHxlbnwwfHx8fDE3Njk1ODYwOTB8MA&ixlib=rb-4.1.0&q=85";
const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Sheeshmahal+Jewellers/@25.3222549,82.9551871,13z/data=!4m7!3m6!1s0x398e2f04645bedcb:0x839f33c7437a3086!8m2!3d25.3271982!4d83.0032499!15sCgxzaGVlc2ggbWFoYWxaDiIMc2hlZXNoIG1haGFskgENamV3ZWxyeV9zdG9yZeABAA!16s%2Fg%2F11s1w1g192?coh=164777&entry=tt&shorturl=1";

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: "Sheeshmahal Jewellers",
  description:
    "Best jewellery shop in Varanasi near Rani Sati Mandir for gold jewellery, diamond jewellery, silver jewellery, and bridal collections.",
  image: HERO_IMAGE,
  telephone: "+91 98395 55066",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nati Imli, Ramkatora, Near Rani Sati Mandir",
    addressLocality: "Varanasi",
    addressRegion: "Uttar Pradesh",
    postalCode: "221001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.3271982,
    longitude: 83.0032499,
  },
  areaServed: "Varanasi",
  sameAs: [
    "https://www.facebook.com/share/1AzM9fEE9j/",
    "https://www.instagram.com/sheeshmahal__jewellers?igsh=NnhyM3luMDVpOHo2",
    "https://wa.me/919839555066",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "18:00",
    },
  ],
};

const TRUST_PILLARS = [
  {
    icon: Award,
    title: "BIS 916 Hallmarked",
    subtitle: "Certified gold purity on every piece",
  },
  {
    icon: Gem,
    title: "Certified Diamonds",
    subtitle: "Ethically sourced & brilliance-tested",
  },
  {
    icon: ShieldCheck,
    title: "100% Gold Buyback",
    subtitle: "Transparent exchange & upgrade policy",
  },
  {
    icon: Sparkles,
    title: "50+ Years Legacy",
    subtitle: "Trusted by Varanasi families",
  },
];

export const HomePage = () => {
  const [jewellery, setJewellery] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jewelleryRes, reviewsRes] = await Promise.all([
          fetch(`${process.env.PUBLIC_URL}/data/jewellery.json`).then((r) => r.json()),
          fetch(`${process.env.PUBLIC_URL}/data/reviews.json`).then((r) => r.json()),
        ]);
        setJewellery(jewelleryRes.slice(0, 4));

        // Merge JSON reviews with localStorage reviews
        const localReviews = JSON.parse(localStorage.getItem("userReviews") || "[]");
        const allReviews = [...localReviews, ...reviewsRes].filter((r) => r.approved);
        setReviews(allReviews);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categories = [
    {
      name: "Gold",
      tagline: "22K Bridal & Everyday",
      image:
        "https://images.unsplash.com/photo-1653227907877-e097195908fb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBqZXdlbGxlcnklMjBzaG93cm9vbSUyMGludGVyaW9yJTIwbGlnaHRpbmd8ZW58MHx8fHwxNzY5NTg2MDg4fDA&ixlib=rb-4.1.0&q=85",
    },
    {
      name: "Silver",
      tagline: "Artisanal & Traditional",
      image:
        "https://images.unsplash.com/photo-1679156271420-e6c596e9c10a?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Diamond",
      tagline: "Solitaires & Fine Sets",
      image:
        "https://images.unsplash.com/photo-1607703829739-c05b7beddf60?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Platinum",
      tagline: "Modern & Minimal",
      image:
        "https://plus.unsplash.com/premium_photo-1680181362119-5c9bf196805f?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  // Repeat reviews enough times so wide viewports never show marquee gaps
  const marqueeReviews =
    reviews.length > 0
      ? [...reviews, ...reviews, ...reviews, ...reviews]
      : [];

  return (
    <div className="bg-stone-50" data-testid="home-page">
      <Seo
        title="Best Jewellery Shop in Varanasi | Gold & Diamond Jewellery Near Rani Sati Mandir"
        description="Sheeshmahal Jewellers is a trusted choice for the best jewellery shop in Varanasi, offering gold jewellery, diamond jewellery, and bridal designs near Rani Sati Mandir."
        keywords={[
          "best jewellery shop in Varanasi",
          "gold jewellery Varanasi",
          "diamond jewellery Varanasi",
          "jewellery near Rani Sati Mandir",
          "Sheeshmahal Jewellers",
        ]}
        image={HERO_IMAGE}
        imageAlt="Sheeshmahal Jewellers in Varanasi showcasing bridal jewellery"
        structuredData={LOCAL_BUSINESS_SCHEMA}
      />

      {/* Hero Section */}
      <section
        className="relative min-h-[74vh] sm:min-h-[82vh] lg:min-h-[86vh] max-h-[920px] flex items-center overflow-hidden"
        aria-labelledby="home-hero-title"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGE}
            alt="Sheeshmahal Jewellers bridal jewellery showcase in Varanasi"
            className="w-full h-full object-cover object-[center_30%]"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-900/60 to-stone-900/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-16 pb-24 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-amber-400/30 px-3.5 sm:px-4 py-1.5 uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[11px] sm:text-xs text-amber-300 font-semibold mb-5 sm:mb-6">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              Trusted Jewellers in Varanasi • 50+ Years
            </span>
            <h1
              id="home-hero-title"
              className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-semibold leading-[1.12] mb-5 sm:mb-6"
            >
              Where Tradition
              <span className="block text-amber-400 italic font-normal mt-1">
                Meets Timeless Elegance
              </span>
            </h1>
            <p className="text-stone-200 text-base sm:text-lg mb-9 leading-relaxed max-w-xl">
              Discover hallmarked gold jewellery, silver jewellery, diamond jewellery, and bridal collections in Varanasi, crafted with generations of artistry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="rounded-full bg-stone-50 text-stone-900 hover:bg-amber-500 hover:text-stone-950 px-8 py-6 uppercase tracking-widest text-xs font-bold shadow-lg transition-all duration-300"
                data-testid="hero-explore-btn"
              >
                <Link to="/gallery">
                  Explore Collection
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full bg-amber-600 text-white border border-amber-500/40 hover:bg-stone-50 hover:text-stone-900 hover:border-stone-50 px-8 py-6 uppercase tracking-widest text-xs font-bold shadow-lg transition-all duration-300"
                data-testid="hero-visit-btn"
              >
                <Link to="/location">
                  <MapPin className="mr-2 w-4 h-4" />
                  Visit Showroom
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Assurance Bar */}
      <section className="relative z-20 -mt-8 sm:-mt-10 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 rounded-2xl bg-white border border-stone-200/80 p-4 sm:p-5 md:p-6 shadow-xl shadow-stone-900/5">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex items-center gap-4 p-2 rounded-xl"
              >
                <div className="w-12 h-12 rounded-xl bg-stone-900 flex items-center justify-center flex-shrink-0">
                  <pillar.icon className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-stone-900">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-stone-500 leading-snug mt-0.5">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Varanasi Gold & Silver Rates Widget */}
      <LiveRatesWidget />

      {/* Categories Section */}
      <section className="py-16 sm:py-20 md:py-28" aria-labelledby="home-categories-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="uppercase tracking-[0.28em] text-xs font-semibold text-amber-600 mb-3 block">
              Our Collections
            </span>
            <h2
              id="home-categories-title"
              className="font-serif text-3xl md:text-4xl text-stone-900 font-semibold"
            >
              Shop by Category
            </h2>
            <p className="text-stone-500 mt-3 text-sm md:text-base max-w-xl mx-auto">
              Curated pieces in hallmarked gold, certified diamonds, fine silver, and platinum.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Link
                  to={`/gallery?category=${category.name}`}
                  className="group relative aspect-[3/4] block overflow-hidden rounded-2xl border border-stone-200/70 shadow-sm hover:shadow-xl transition-all duration-500"
                  data-testid={`category-${category.name.toLowerCase()}`}
                >
                  <img
                    src={category.image}
                    alt={`${category.name} jewellery collection at Sheeshmahal Jewellers in Varanasi`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-900/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 md:p-6 flex flex-col gap-1 sm:gap-1.5">
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-wider sm:tracking-widest text-amber-300 font-semibold">
                      {category.tagline}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl md:text-2xl text-white font-semibold">
                      {category.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-stone-200 text-[11px] sm:text-sm font-medium mt-0.5 sm:mt-1 group-hover:text-amber-300 transition-colors">
                      View Collection
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-16 sm:py-20 md:py-24 bg-white" aria-labelledby="home-featured-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6"
          >
            <div>
              <span className="uppercase tracking-[0.28em] text-xs text-amber-600 font-semibold mb-3 block">
                Handpicked for You
              </span>
              <h2
                id="home-featured-title"
                className="font-serif text-3xl md:text-4xl text-stone-900 font-semibold"
              >
                Featured Pieces
              </h2>
              <p className="text-stone-500 text-sm md:text-base mt-2">
                Click any creation to inspect details and enquire directly with our showroom.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 px-6 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300"
              data-testid="view-all-btn"
            >
              <Link to="/gallery">
                View All Pieces <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-2xl border border-stone-100 p-3.5 bg-stone-50"
                >
                  <div className="aspect-square rounded-xl bg-stone-200 mb-4" />
                  <div className="h-5 bg-stone-200 rounded-full w-3/4 mb-2" />
                  <div className="h-4 bg-stone-200 rounded-full w-full mb-1" />
                  <div className="h-4 bg-stone-200 rounded-full w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {jewellery.map((item, index) => (
                <div key={item.id} className="h-full" data-testid={`featured-item-${index}`}>
                  <JewelleryCard item={item} onSelect={setSelectedItem} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Heritage Showroom Spotlight */}
      <section className="py-16 sm:py-20 md:py-28 bg-stone-50 overflow-x-clip" aria-labelledby="home-heritage-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative sm:pb-6 lg:pb-0"
            >
              <div className="aspect-[4/4.5] overflow-hidden rounded-3xl border border-stone-200 shadow-lg">
                <img
                  src={about2}
                  alt="Sheeshmahal Jewellers showroom interior in Varanasi near Rani Sati Mandir"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 sm:max-w-xs rounded-2xl bg-stone-900/95 backdrop-blur-md text-white p-5 shadow-xl border border-stone-700/60">
                <p className="font-num text-2xl font-bold text-amber-400">50+ Years</p>
                <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                  Serving Varanasi families from Sheeshmahal Chauraha, near Rani Sati Mandir.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="pt-4 lg:pt-0"
            >
              <span className="uppercase tracking-[0.28em] text-xs text-amber-600 font-semibold mb-3 block">
                Our Heritage
              </span>
              <h2
                id="home-heritage-title"
                className="font-serif text-3xl md:text-4xl text-stone-900 font-semibold leading-tight mb-6"
              >
                Crafting Precious Heirlooms in the Heart of Varanasi
              </h2>
              <p className="text-stone-600 leading-relaxed mb-6">
                For over five decades, Sheeshmahal Jewellers has been a trusted destination for gold, silver, diamond, and bridal jewellery. Every creation reflects the cultural richness of Kashi—crafted by master artisans with complete purity transparency.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="rounded-2xl bg-white border border-stone-200/80 p-4">
                  <p className="font-num text-2xl font-bold text-stone-900">100%</p>
                  <p className="text-xs text-stone-500 mt-1">BIS Hallmarked &amp; Buyback Assured</p>
                </div>
                <div className="rounded-2xl bg-white border border-stone-200/80 p-4">
                  <p className="font-num text-2xl font-bold text-stone-900">Custom</p>
                  <p className="text-xs text-stone-500 mt-1">Bespoke Bridal &amp; Trousseau Design</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  className="rounded-full bg-stone-900 text-white hover:bg-amber-600 px-7 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300"
                >
                  <Link to="/about">
                    Read Our Story
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 px-7 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300"
                >
                  <Link to="/contact">Book a Private Visit</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section
        className="py-16 sm:py-20 md:py-24 bg-stone-100 overflow-hidden"
        aria-labelledby="home-reviews-title"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6"
          >
            <div>
              <span className="uppercase tracking-[0.28em] text-xs text-amber-600 font-semibold mb-3 block">
                Customer Stories
              </span>
              <h2
                id="home-reviews-title"
                className="font-serif text-3xl md:text-4xl text-stone-900 font-semibold"
              >
                What Our Customers Say
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                asChild
                variant="outline"
                className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 px-5 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300"
              >
                <Link to="/contact">
                  <PenLine className="w-3.5 h-3.5 mr-2 text-amber-600 group-hover:text-white transition-colors" />
                  Leave a Review
                </Link>
              </Button>
              <Button
                asChild
                className="rounded-full bg-stone-900 text-stone-50 hover:bg-amber-600 px-5 py-5 uppercase tracking-widest text-xs font-semibold transition-all duration-300"
              >
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="google-reviews-link"
                  aria-label="Read Sheeshmahal Jewellers reviews on Google Maps"
                >
                  <ExternalLink className="w-3.5 h-3.5 mr-2" />
                  Review us on Google
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Marquee Reviews */}
        {marqueeReviews.length > 0 && (
          <div className="relative marquee-mask">
            <div className="flex gap-6 animate-marquee w-max">
              {marqueeReviews.map((review, index) => (
                <ReviewCard key={`${review.id}-${index}`} review={review} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* FAQ Section */}
      <ShowroomFaq />

      {/* CTA Section */}
      <section className="py-14 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-12 bg-stone-50" aria-labelledby="home-cta-title">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-stone-900 px-5 py-12 sm:px-10 sm:py-16 md:px-16 md:py-20 text-center shadow-2xl border border-stone-800"
          >
            <span className="uppercase tracking-[0.28em] text-xs text-amber-400 font-semibold mb-4 block">
              Visit Sheeshmahal Jewellers
            </span>
            <h2
              id="home-cta-title"
              className="font-serif text-3xl md:text-4xl lg:text-5xl text-white font-semibold mb-6"
            >
              Experience the Magic of
              <span className="block text-amber-400 mt-1">Handcrafted Jewellery</span>
            </h2>
            <p className="text-stone-300 text-base md:text-lg mb-9 max-w-2xl mx-auto leading-relaxed">
              Visit our showroom in the heart of Varanasi and discover pieces that will become treasured heirlooms for generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                className="rounded-full bg-amber-600 text-white hover:bg-stone-50 hover:text-stone-900 px-8 py-6 uppercase tracking-widest text-xs font-bold transition-all duration-300"
                data-testid="cta-location-btn"
              >
                <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
                  <MapPin className="w-4 h-4 mr-2" />
                  Get Directions
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-stone-600 text-stone-100 hover:bg-stone-50 hover:text-stone-900 hover:border-stone-50 px-8 py-6 uppercase tracking-widest text-xs font-bold transition-all duration-300 bg-transparent"
                data-testid="cta-call-btn"
              >
                <a href="tel:+919839555066">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick View Modal */}
      <JewelleryModal
        item={selectedItem}
        open={Boolean(selectedItem)}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      />
    </div>
  );
};

export default HomePage;
