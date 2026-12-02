/**
 * Editorial section heading with optional natural numbering (never code comments or pills).
 */
export default function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  as = 'h2',
  className = '',
}) {
  const HeadingTag = as;

  return (
    <div className={`max-w-2xl space-y-3 ${className}`}>
      {(index || eyebrow) && (
        <p className="flex items-center gap-2 text-sm font-medium text-sky-700 dark:text-sky-400">
          {index && (
            <span className="font-mono tabular-nums text-sky-700/90 dark:text-sky-400/90">
              {index}.
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <HeadingTag
        id={id}
        className="font-display text-2xl font-bold tracking-tight text-[#0B1324] dark:text-[#F4F7FB] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.2]"
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="text-[15px] leading-relaxed text-[#3B4C66] dark:text-[#A2B0C6] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
