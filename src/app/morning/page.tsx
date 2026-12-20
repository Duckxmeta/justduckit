import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Morning",
  description: "Daily Awakening Alpha with Vee. 7am–9am EST. Start the day with clarity and the pack.",
  alternates: { canonical: "https://justduckit.xyz/morning" },
};

export default function Morning() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="space-y-8">
        <div className="relative aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-2xl border border-border">
          <Image
            src="/media/VUCK1.jpg"
            alt="Vee and Duck"
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 448px"
            priority
          />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Morning</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Awakening Alpha with @veemeta. Daily X Space. 7am – 9am EST.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Start the day with intention. Morning prayer time, clear energy, and the pack that shows up. Vee hosts. We lock in.
          </p>
          <div className="pt-4 space-y-3">
            <a
              href="https://x.com/veemeta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-primary text-black font-semibold text-sm px-5 py-3 hover:bg-primary-hover transition"
            >
              Follow @veemeta <ArrowRight className="h-4 w-4" />
            </a>
            <p className="text-sm text-muted-foreground">
              Notifications on. Every day.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-center text-sm text-muted-foreground">Space hosts</p>
          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border">
              <Image
                src="/media/vee-pfp.jpg"
                alt="Vee"
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border">
              <Image
                src="/media/duck-pfp.jpg"
                alt="Duck"
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
