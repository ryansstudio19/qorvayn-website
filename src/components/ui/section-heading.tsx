import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center';
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = 'center',
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3.5',
        align === 'center' && 'items-center text-center',
        className
      )}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2.5">
          <span className="w-4 h-[1px] bg-[#4F8CFF]/70" aria-hidden="true" />
          <span className="text-[11px] font-mono font-medium tracking-[0.18em] uppercase text-[#94A3B8]">
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={cn(
          'font-display font-semibold text-[#F8FAFC] leading-[1.08] tracking-[-0.03em]',
          'text-3xl sm:text-4xl lg:text-5xl',
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="text-[#94A3B8] text-base sm:text-lg leading-relaxed max-w-2xl mt-1">
          {description}
        </p>
      )}
    </div>
  );
}
