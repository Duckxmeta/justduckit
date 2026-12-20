import type { Metadata } from "next";
import SupportButtons from "@/components/SupportButtons";

export const metadata: Metadata = {
  title: "Support",
  description: "Ways to support the work: payments, Decent Ducks NFT, and virtual sanctuary adoptions that help care for the rescue birds.",
  alternates: { canonical: "https://justduckit.xyz/support" },
};

export default function Support() {
  return (
    <div className="mx-auto max-w-xl px-6 py-16 sm:py-24">
      <div className="space-y-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Support</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Clear ways to support the work. No pressure. Just easy.
        </p>

        <div className="pt-2">
          <SupportButtons />
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <a
            href="https://www.solonchain.io/marketplace/collection/decent_ducks"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border px-6 py-4 text-sm font-semibold text-foreground hover:border-primary/40 transition"
          >
            Decent Ducks NFT collection
          </a>
          <a
            href="https://adoptaduck.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border px-6 py-4 text-sm font-semibold text-foreground hover:border-primary/40 transition"
          >
            Virtual sanctuary adoptions (adoptaduck.org)
          </a>
        </div>

        <p className="text-sm text-muted-foreground">
          Virtual adoptions help care for the rescue birds at Decent Ducks Sanctuary.
        </p>
      </div>
    </div>
  );
}
