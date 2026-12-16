import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function Heading({
  label,
  title,
  page,
  children,
}: {
  label?: ReactNode;
  title: ReactNode;
  page?: boolean;
  children?: ReactNode;
}) {
  const Title = page ? "h1" : "h2";
  return (
    <div className="sig-heading">
      {label && <span className="kicker">{label}</span>}
      <Title className="sig-title">{title}</Title>
      {children}
    </div>
  );
}

export function More({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link className="sig-more" href={href}>
      {children}
      <ArrowRight size={19} />
    </Link>
  );
}
