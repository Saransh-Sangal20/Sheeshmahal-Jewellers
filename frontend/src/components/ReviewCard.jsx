import { Star, Quote } from "lucide-react";

export const ReviewCard = ({ review }) => {
  const renderStars = (rating) => {
    return (
      <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < rating
                ? "fill-amber-500 text-amber-500"
                : "fill-stone-200 text-stone-200"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <article
      className="rounded-2xl bg-white p-5 sm:p-6 border border-stone-200/80 shadow-sm w-[275px] sm:w-[320px] md:w-[340px] flex-shrink-0 flex flex-col justify-between gap-4 hover:shadow-md hover:border-amber-200 transition-all duration-300"
      data-testid="review-card"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-amber-400 font-serif text-base font-semibold">
              {review.name.charAt(0)}
            </div>
            <div>
              <h4 className="font-medium text-stone-900 text-sm">{review.name}</h4>
              {renderStars(review.rating)}
            </div>
          </div>
          <Quote className="w-5 h-5 text-amber-500/40 flex-shrink-0" />
        </div>
        <p className="text-stone-600 text-sm leading-relaxed line-clamp-4">
          &ldquo;{review.comment}&rdquo;
        </p>
      </div>
      <span className="text-[11px] uppercase tracking-widest text-stone-400 font-medium">
        Verified Showroom Customer
      </span>
    </article>
  );
};

export default ReviewCard;
