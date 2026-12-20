import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Social",
  description: "All the places to find JustDuckIt. X, Instagram, Facebook, TikTok, and YouTube.",
  alternates: { canonical: "https://justduckit.xyz/social" },
};

const links = [
  {
    name: "X",
    handle: "@Ducksonx",
    href: "https://x.com/ducksonx",
    note: "Daily Spaces and the main timeline.",
  },
  {
    name: "Instagram",
    handle: "@justduckits",
    href: "https://www.instagram.com/justduckits",
    note: "Photos and short clips.",
  },
  {
    name: "Facebook",
    handle: "JustDuckIt",
    href: "https://www.facebook.com/share/18Zh8XnFWX/",
    note: "Longer posts and community.",
  },
  {
    name: "TikTok",
    handle: "@ducksontiktok",
    href: "https://www.tiktok.com/@ducksontiktok",
    note: "Short-form travel and sanctuary.",
  },
  {
    name: "YouTube",
    handle: "@justduckits",
    href: "https://youtube.com/@justduckits",
    note: "Longer films and recaps.",
  },
];

export default function Social() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      <div className="space-y-8">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Social</h1>
          <p className="text-lg text-muted-foreground">
            All the places to follow along.
          </p>
        </div>

        <div className="space-y-3">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl border border-border p-5 hover:border-primary/40 transition"
            >
              <div>
                <p className="font-semibold text-foreground">{l.name}</p>
                <p className="text-sm text-muted-foreground">{l.handle}</p>
                <p className="text-sm text-muted-foreground mt-1">{l.note}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-primary shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
