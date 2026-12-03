import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, X, Phone, MessageCircle, Sparkles } from "lucide-react";
import JewelleryCard from "@/components/JewelleryCard";
import JewelleryModal from "@/components/JewelleryModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Seo from "@/components/Seo";

export const GalleryPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allJewellery, setAllJewellery] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get("category") || "All"
  );

  // Sync URL query param if user navigates with category link
  useEffect(() => {
    const paramCategory = searchParams.get("category") || "All";
    setActiveCategory(paramCategory);
  }, [searchParams]);

  // Fetch all jewellery once on mount
  useEffect(() => {
    const fetchJewellery = async () => {
      try {
        const res = await fetch(`${process.env.PUBLIC_URL}/data/jewellery.json`);
        const data = await res.json();
        setAllJewellery(data);

        // Extract unique categories
        const uniqueCategories = [...new Set(data.map((item) => item.category))];
        setCategories(["All", ...uniqueCategories]);
      } catch (error) {
        console.error("Error fetching jewellery:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJewellery();
  }, []);

  const jewellery = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();
    return allJewellery.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !normalizedSearch ||
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.description.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, allJewellery, searchQuery]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    handleCategoryChange("All");
  };

  return (
    <div className="bg-stone-50 min-h-screen" data-testid="gallery-page">
      <Seo
        title="Jewellery Gallery in Varanasi"
        description="Browse gold jewellery, diamond jewellery, silver pieces, and bridal collections from Sheeshmahal Jewellers in Varanasi."
        keywords={[
          "jewellery gallery Varanasi",
          "gold jewellery Varanasi",
          "diamond jewellery Varanasi",
          "Sheeshmahal Jewellers",
        ]}
      />
      {/* Hero */}
      <section
        className="relative min-h-[45vh] sm:min-h-[54vh] max-h-[620px] flex items-center overflow-hidden"
        aria-labelledby="gallery-hero-title"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1600"
            alt="Luxury jewellery showroom display in Varanasi"
            className="w-full h-full object-cover object-[center_40%]"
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
              Our Collection
            </span>

            <h1
              id="gallery-hero-title"
              className="font-serif text-4xl md:text-5xl text-white font-semibold mb-4"
            >
              Jewellery Gallery
            </h1>

            <p className="text-stone-200 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Explore our exquisite collection of handcrafted jewellery. Click any piece for a closer view and instant showroom enquiry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter & Search */}
      <section className="sticky top-16 md:top-20 z-40 bg-stone-50/95 backdrop-blur-md border-b border-stone-200/80 py-3.5 sm:py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => handleCategoryChange(category)}
                variant={activeCategory === category ? "default" : "outline"}
                className={`rounded-full px-5 py-2 uppercase tracking-widest text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-stone-900 text-amber-400 border-stone-900 shadow-sm hover:bg-stone-800 hover:text-amber-300"
                    : "bg-white text-stone-700 border-stone-200 hover:bg-amber-600 hover:border-amber-600 hover:text-white"
                }`}
                data-testid={`filter-${category.toLowerCase()}`}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gold, bridal, rings..."
                aria-label="Search jewellery collection"
                className="rounded-full pl-10 pr-9 h-10 bg-white border-stone-200 focus-visible:ring-amber-600 text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            {!loading && (
              <span className="text-xs font-medium text-stone-500 whitespace-nowrap hidden sm:inline">
                {jewellery.length} {jewellery.length === 1 ? "piece" : "pieces"}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 sm:py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-2xl border border-stone-200 bg-white p-3.5"
                >
                  <div className="aspect-square rounded-xl bg-stone-200 mb-4" />
                  <div className="h-5 bg-stone-200 rounded-full w-3/4 mb-2" />
                  <div className="h-4 bg-stone-200 rounded-full w-full mb-1" />
                  <div className="h-4 bg-stone-200 rounded-full w-2/3" />
                </div>
              ))}
            </div>
          ) : jewellery.length === 0 ? (
            <div className="text-center py-20 rounded-3xl bg-white border border-stone-200/80 max-w-xl mx-auto px-6">
              <p className="font-serif text-2xl text-stone-900 mb-2">
                No matching pieces found
              </p>
              <p className="text-stone-500 text-sm mb-6">
                Try clearing your search or switching back to all collections.
              </p>
              <Button
                onClick={resetFilters}
                className="rounded-full bg-stone-900 text-white hover:bg-amber-600 px-6 py-5 uppercase tracking-widest text-xs font-semibold"
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {jewellery.map((item) => (
                <JewelleryCard
                  key={item.id}
                  item={item}
                  onSelect={setSelectedItem}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 sm:pb-20 pt-4 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-stone-900 px-5 py-12 sm:px-8 sm:py-14 md:py-16 text-center shadow-xl border border-stone-800">
            <h3 className="font-serif text-2xl md:text-4xl text-stone-50 font-semibold mb-4">
              Let Us Help You Find Your{" "}
              <span className="text-amber-400">Perfect Jewellery</span>
            </h3>
            <p className="text-stone-300 mb-8 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
              Visit our showroom in Varanasi to explore our complete collection or connect with us for custom jewellery designs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                className="rounded-full bg-amber-600 text-white hover:bg-stone-50 hover:text-stone-900 px-8 py-6 uppercase tracking-widest text-xs font-bold transition-all duration-300"
                data-testid="gallery-call-btn"
              >
                <a href="tel:+919839555066">
                  <Phone className="w-4 h-4 mr-2" />
                  Call: +91 98395 55066
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="group rounded-full border-stone-600 text-stone-100 hover:bg-stone-50 hover:text-stone-900 hover:border-stone-50 px-8 py-6 uppercase tracking-widest text-xs font-bold transition-all duration-300 bg-transparent"
              >
                <a
                  href="https://wa.me/919194055066"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4 mr-2 text-amber-400 group-hover:text-amber-600 transition-colors" />
                  Enquire on WhatsApp
                </a>
              </Button>
            </div>
          </div>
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

export default GalleryPage;
