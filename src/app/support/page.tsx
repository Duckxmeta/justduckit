import type { Metadata } from "next";
import SupportButtons from "@/components/SupportButtons";

export const metadata: Metadata = {
  title: "Support",
  description: "Clear ways to bless or support the work. PayPal, Cash App, Stripe, crypto, and the Decent Ducks NFT collection.",
  alternates: { canonical: "https://justduckit.xyz/support" },
};

export default function Support() {
  return (
    <div className="mx-auto max-w-xl px-6 py-16 sm:py-24">
      <div className="space-y-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Support</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          If you want to bless the work, here are the clear ways. No pressure. Just easy.
        </p>
        <div className="pt-2">
          <SupportButtons />
        </div>
        <div className="pt-4">
          <a
            href="https://www.solonchain.io/marketplace/collection/decent_ducks"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-border px-6 py-4 text-sm font-semibold text-foreground hover:border-primary/40 transition"
          >
            Decent Ducks NFT collection
          </a>
        </div>
        <p className="text-sm text-muted-foreground">
          Daily Spaces, the sanctuary, the retreat, and the films all keep going because people show up.
        </p>
      </div>
    </div>
  );
}
