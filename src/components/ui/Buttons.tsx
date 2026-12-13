import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utilities/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  className?: string;
}

export function PrimaryButton({
  children,
  href,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full bg-[#465441] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#FBF8F1] shadow-sm transition-all duration-200 hover:bg-[#343B2F] hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  href,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full border border-[#92775F]/45 bg-[#FBF8F1] px-6 py-3.5 text-sm font-semibold tracking-wide text-[#343B2F] transition-all duration-200 hover:border-[#343B2F] hover:bg-[#FFFFFF] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C9D2B8] bg-[#FBF8F1] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#465441]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#465441]" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#343B2F] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#77786F] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-2xl bg-[#C9D2B8]/35",
        className
      )}
      aria-hidden="true"
    />
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-3xl border border-[#C9D2B8]/70 bg-[#FBF8F1] p-10 text-center">
      <h3 className="font-serif text-2xl font-semibold text-[#343B2F]">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#77786F]">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-6">
          <SecondaryButton type="button" onClick={onAction}>
            {actionLabel}
          </SecondaryButton>
        </div>
      )}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this section right now. Please try again.",
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-3xl border border-[#92775F]/40 bg-[#FBF8F1] p-8 text-center"
    >
      <h3 className="font-serif text-xl font-semibold text-[#343B2F]">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#77786F]">
        {description}
      </p>
      {onRetry && (
        <div className="mt-5">
          <SecondaryButton type="button" onClick={onRetry}>
            Try Again
          </SecondaryButton>
        </div>
      )}
    </div>
  );
}
