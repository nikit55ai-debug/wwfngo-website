import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[transform,background-color,color,box-shadow] duration-200 ease-out focus-visible:outline-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-13 px-7 text-base",
};

const variants: Record<Variant, string> = {
  // white text on royal blue — the primary, confident move
  primary:
    "bg-flow text-paper shadow-[0_10px_28px_-10px_rgba(27,77,228,0.75)] hover:bg-flow-bright hover:-translate-y-0.5",
  // outlined, for secondary actions on light
  secondary:
    "border border-ink/15 bg-paper text-ink hover:border-flow/40 hover:text-flow hover:-translate-y-0.5",
  ghost: "text-flow hover:bg-flow-pale",
  // for use on dark blue sections — white pill, blue label
  dark: "bg-paper text-flow hover:bg-flow-pale hover:-translate-y-0.5",
};

type ButtonProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

export default function Button({
  href,
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  // External / placeholder donate links use a plain anchor; in-page anchors too.
  const isInternalRoute = href.startsWith("/") && !href.startsWith("//");

  if (isInternalRoute) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
