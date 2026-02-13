import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
}

const sizes = { sm: "text-xl", md: "text-2xl", lg: "text-4xl" };

export function Logo({ size = "md", href = "/" }: LogoProps) {
  const logo = (
    <span className={`font-bold ${sizes[size]} tracking-tight`}>
      <span className="text-brand-slate-900">Ignite</span>
      <span className="text-brand-red-500">IQ</span>
    </span>
  );

  if (href) {
    return <Link href={href}>{logo}</Link>;
  }

  return logo;
}
