import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "filled" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "border border-signal-blue text-signal-blue bg-transparent hover:bg-signal-blue/5 rounded-lg px-3 py-[5px]",
  secondary:
    "border border-twilight text-twilight bg-transparent hover:bg-twilight/5 rounded-lg px-3 py-[5px]",
  filled:
    "border border-twilight bg-dusk text-white hover:bg-twilight rounded-lg px-4 py-2",
  ghost:
    "border-none bg-transparent text-charcoal hover:text-graphite underline-offset-4 hover:underline px-0 py-0",
};

const base =
  "inline-flex items-center justify-center gap-2 font-af text-[15px] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
};

export default function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", children, className = "" } = props;
  const classes = `${base} ${variantClasses[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} target={props.target} rel={props.rel} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, href: _h, ...rest } = props as ButtonProps;
  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}
