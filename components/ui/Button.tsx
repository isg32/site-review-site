import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "filled" | "ghost";
type Size = "sm" | "md";

const variantClasses: Record<Variant, Record<Size, string>> = {
  primary: {
    md: "border border-signal-blue text-signal-blue bg-transparent hover:bg-signal-blue/5 rounded-lg px-4 py-2.5 text-[15px]",
    sm: "border border-signal-blue text-signal-blue bg-transparent hover:bg-signal-blue/5 rounded-lg px-3 py-1.5 text-[13px]",
  },
  secondary: {
    md: "border border-twilight text-twilight bg-transparent hover:bg-twilight/5 rounded-lg px-4 py-2.5 text-[15px]",
    sm: "border border-twilight text-twilight bg-transparent hover:bg-twilight/5 rounded-lg px-3 py-1.5 text-[13px]",
  },
  filled: {
    md: "border border-twilight bg-dusk text-white hover:bg-twilight rounded-lg px-5 py-3 text-[15px]",
    sm: "border border-twilight bg-dusk text-white hover:bg-twilight rounded-lg px-3.5 py-2 text-[13px]",
  },
  ghost: {
    md: "border-none bg-transparent text-charcoal hover:text-graphite underline-offset-4 hover:underline px-0 py-0 text-[15px]",
    sm: "border-none bg-transparent text-charcoal hover:text-graphite underline-offset-4 hover:underline px-0 py-0 text-[13px]",
  },
};

const base =
  "inline-flex items-center justify-center gap-2 font-af font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export default function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", children, className = "" } = props;
  const classes = `${base} ${variantClasses[variant][size]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, href: _h, ...rest } = props as ButtonProps;
  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}
