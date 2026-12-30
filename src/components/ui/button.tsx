import Link from "next/link";

const VARIANTS = {
  coral: "bg-coral text-petrol-deep hover:bg-white",
  outline: "text-white inset-ring inset-ring-mist/55 hover:bg-white/12",
};

const SIZES = {
  small: "h-11",
  large: "h-13",
};

type ButtonProps = {
  href: string;
  label: string;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  onClick?: () => void;
};

export function Button({ href, label, variant = "coral", size = "large", onClick }: ButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`type-label inline-flex items-center justify-center rounded-lg px-6 whitespace-nowrap transition-colors duration-400 ease-button ${SIZES[size]} ${VARIANTS[variant]}`}
    >
      {label}
    </Link>
  );
}
