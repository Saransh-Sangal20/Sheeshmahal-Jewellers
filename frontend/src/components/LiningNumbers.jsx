/**
 * Renders text where numeric tokens (e.g. 24K, 22, 100%, 50+) use crisp
 * sans-serif lining tabular numerals (.font-num) even inside Playfair Display headings.
 */
export const LiningNumbers = ({ text, className = "" }) => {
  if (typeof text !== "string") return text ?? null;

  const parts = text.split(/(\d+(?:[.,:/-]\d+)*(?:[Kk%+]|\b)?)/g);

  return (
    <>
      {parts.map((part, idx) =>
        /^\d/.test(part) ? (
          <span key={idx} className={`font-num ${className}`}>
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
};

export default LiningNumbers;
