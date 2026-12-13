import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Travel",
  description: "Place-based films and stories from the road. Travel vlogging with JustDuckIt.",
  alternates: { canonical: "https://justduckit.xyz/travel" },
};

export default function Travel() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Travel</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Short films about real places. The fuller story lives here. From local landmarks to trips with the pack, the work is place-based and on the ground.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Recent: DDMiami 2026. More from the road as it happens.
        </p>
        <div className="pt-4">
          <Link href="/doginaldogs" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            DDMiami & the pack <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
