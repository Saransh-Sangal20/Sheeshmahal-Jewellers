import { motion } from "framer-motion";
import { Eye, ArrowUpRight } from "lucide-react";
import LiningNumbers from "@/components/LiningNumbers";

export const JewelleryCard = ({ item, onSelect }) => {
  const handleKeyDown = (e) => {
    if (onSelect && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onSelect(item);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      onClick={() => onSelect?.(item)}
      onKeyDown={handleKeyDown}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      aria-label={onSelect ? `View details for ${item.name}` : undefined}
      className={`group h-full flex flex-col rounded-2xl bg-white border border-stone-200/80 p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-amber-300/80 ${
        onSelect ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600" : ""
      }`}
      data-testid={`jewellery-card-${item.id}`}
    >
      {/* Image Container */}
      <div className="relative aspect-square flex-shrink-0 overflow-hidden rounded-xl bg-stone-100 mb-4">
        <img
          src={item.imageUrl}
          alt={`${item.name} jewellery from Sheeshmahal Jewellers in Varanasi`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category pill */}
        <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[11px] uppercase tracking-widest font-semibold text-stone-800 shadow-sm">
          {item.category}
        </span>

        {/* Quick View badge */}
        {onSelect && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-stone-900/90 text-white px-3.5 py-1.5 text-xs font-medium shadow-md opacity-95 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300">
            <Eye className="w-3.5 h-3.5 text-amber-400" />
            Quick View
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-1.5 pb-1.5 space-y-1.5">
        <div className="flex items-start justify-between gap-2 min-h-[3.25rem]">
          <h3 className="font-serif text-lg md:text-xl text-stone-900 font-semibold leading-snug line-clamp-2 group-hover:text-amber-700 transition-colors">
            <LiningNumbers text={item.name} />
          </h3>
          {onSelect && (
            <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-amber-600 transition-colors flex-shrink-0 mt-1" />
          )}
        </div>
        <p className="text-stone-600 text-sm leading-relaxed line-clamp-2 min-h-[2.75rem]">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
};

export default JewelleryCard;
