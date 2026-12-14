import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Doginal Dogs",
  description: "Doginal Dogs, Crypto Spaces Network, and DDMiami. Community links with Vee & Duck.",
  alternates: { canonical: "https://justduckit.xyz/doginaldogs" },
};

export default function DoginalDogs() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="space-y-10">
        <div className="relative aspect-[16/9] max-w-md mx-auto overflow-hidden rounded-2xl border border-border bg-black">
          <Image
            src="/media/ddlogo.png"
            alt="Doginal Dogs"
            fill
            className="object-contain p-8"
            sizes="(max-width: 768px) 100vw, 448px"
            priority
          />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Doginal Dogs</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            The pack that got us further. Events, Spaces, and the community that shows up.
          </p>
        </div>

        <div className="relative aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-2xl border border-border">
          <Image
            src="/media/DDLtounrey.jpeg"
            alt="Doginal Dogs Legends tournament"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 448px"
          />
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">Official sites</h2>
          <ul className="space-y-2 text-muted-foreground">
            <li>
              <a href="https://doginaldogs.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
                doginaldogs.com <ArrowRight className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a href="https://cryptospaces.net" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
                Crypto Spaces Network (CSN) — mention Vee & Duck <ArrowRight className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a href="https://www.ddmiami.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">
                DDMiami <ArrowRight className="h-3 w-3" />
              </a>
            </li>
          </ul>
        </section>

        <p className="text-sm text-muted-foreground">
          Future events will land here. DDMiami 2026 was the latest. Next ones as they come.
        </p>
      </div>
    </div>
  );
}
