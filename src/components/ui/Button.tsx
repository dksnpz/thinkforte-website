import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "accent";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-[0.12em] transition-all duration-300 rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:opacity-50 disabled:cursor-not-allowed select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-canvas hover:bg-white hover:shadow-[0_10px_30px_-10px_rgba(255,255,255,0.4)]",
  secondary:
    "border border-line-strong text-fg hover:border-fg hover:bg-elevated",
  ghost: "text-fg hover:bg-elevated",
  accent: "bg-accent text-canvas hover:bg-accent-soft",
};

const sizes: Record<Size, string> = {
  sm: "text-[0.68rem] px-4 py-2.5",
  md: "text-[0.74rem] px-6 py-3.5",
  lg: "text-[0.8rem] px-8 py-4",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = CommonProps & {
  href: string;
  onClick?: () => void;
};

export function Button(props: ButtonProps | LinkProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth,
    className,
    children,
  } = props;
  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes} onClick={props.onClick}>
        {children}
      </Link>
    );
  }

  // Pull out the presentational props so only valid <button> attributes remain.
  const {
    variant: _variant,
    size: _size,
    fullWidth: _fullWidth,
    className: _className,
    children: _children,
    ...buttonProps
  } = props as ButtonProps;

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
