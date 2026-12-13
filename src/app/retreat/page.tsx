import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Retreat",
  description: "Duck retreat opportunities and the Decent Ducks sanctuary. Real animal care and time on the land.",
  alternates: { canonical: "https://justduckit.xyz/retreat" },
};

export default function Retreat() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="space-y-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Retreat</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Opportunities to visit and time with the animals. Decent Ducks is a real sanctuary for domestic ducks and other birds that need care.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          The retreat side is still forming. The sanctuary work is ongoing. Care, education, and a place that doesn’t dump the ones that can’t make it on their own.
        </p>
        <div className="pt-4 flex flex-wrap gap-4">
          <a href="https://adoptaduck.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Decent Ducks / adoptaduck.org <ArrowRight className="h-4 w-4" />
          </a>
          <Link href="/duck" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            More on the sanctuary <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
