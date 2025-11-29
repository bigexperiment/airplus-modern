"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ href, label }: { href: string; label: string }) => {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link href={href} className={`px-4 py-2 rounded-full text-sm transition ${active ? "bg-white/10" : "hover:bg-white/5"}`}>
      {label}
    </Link>
  );
};

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b border-white/10 bg-black/40">
      <div className="container-px h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg tracking-tight">
          AirPlus Nepal
        </Link>
        <nav className="flex items-center gap-2">
          <NavLink href="/treks" label="Treks" />
          <NavLink href="/contact" label="Contact" />
        </nav>
      </div>
    </header>
  );
}
