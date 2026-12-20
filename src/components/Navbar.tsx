"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Travel", href: "/travel" },
    { name: "Retreat", href: "/retreat" },
    { name: "Morning", href: "/morning" },
    { name: "Zen", href: "/zen" },
    { name: "Dogs", href: "/doginaldogs" },
    { name: "About", href: "/about" },
    { name: "Social", href: "/social" },
    { name: "Support", href: "/support" },
    { name: "Get in touch", href: "/get-in-touch" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border glass-panel transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex">
            <Link href="/" className="flex flex-shrink-0 items-center gap-3 group">
              <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-border group-hover:border-primary transition-colors">
                <Image
                  src="/media/decent-ducks-nft-solana.png"
                  alt="JustDuckIt black duck logo"
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                JustDuckIt<span className="text-primary font-black">.</span>
              </span>
            </Link>
          </div>

          <nav aria-label="Main Navigation" className="hidden md:flex space-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              const isQuiet = ["Support", "Social", "Get in touch"].includes(item.name);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary text-black font-semibold shadow-md shadow-primary/20"
                      : isQuiet
                      ? "text-muted-foreground/70 hover:text-foreground hover:bg-white/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-white/5 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <nav aria-label="Mobile Navigation" className="md:hidden border-t border-border bg-background/95 backdrop-blur-md">
          <div className="space-y-1 px-2 pb-3 pt-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              const isQuiet = ["Support", "Social", "Get in touch"].includes(item.name);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-base font-medium transition-all ${
                    isActive
                      ? "bg-primary text-black font-semibold"
                      : isQuiet
                      ? "text-muted-foreground/70 hover:bg-white/5 hover:text-foreground"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
