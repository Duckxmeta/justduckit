import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Morning",
  description: "Daily Awakening Alpha with Vee. 7am–9am EST. Morning prayer time and the start of the day.",
  alternates: { canonical: "https://justduckit.xyz/morning" },
};

export default function Morning() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Morning</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Awakening Alpha with @veemeta. Daily X Space. 7am – 9am EST.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Start the day with the pack. Morning prayer time, lock-in energy, and whatever the timeline needs. Vee hosts. We pull up.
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
            Turn on notifications. The Space runs every day.
          </p>
        </div>
      </div>
    </div>
  );
}
