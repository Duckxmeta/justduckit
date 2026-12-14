import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Zen",
  description: "USSI systems for business, Arsenal sovereign intelligence, and the AI Pioneer Program for youth.",
  alternates: { canonical: "https://justduckit.xyz/zen" },
};

export default function Zen() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="space-y-10">
        <div className="relative aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-2xl border border-border">
          <Image
            src="/media/ZENsov.PNG"
            alt="Sovereign Arsenal"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 448px"
            priority
          />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Zen</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            United States Super Intelligence. Systems that save time and money. Sovereign tools. Youth who build.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">Systems for business</h2>
          <p className="text-muted-foreground leading-relaxed">
            ZEN AI Co. builds custom tools that cut repetitive work. Practical systems that pay for themselves in time saved.
          </p>
          <a href="https://www.zenai.world/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            zenai.world <ArrowRight className="h-4 w-4" />
          </a>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">Arsenal — sovereign intelligence</h2>
          <p className="text-muted-foreground leading-relaxed">
            Your agents, your data, your rules. Build, deploy, and control the full stack. No lock-in.
          </p>
          <a href="https://arsenal.world/?ref=KYLE-ACDF" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Arsenal <ArrowRight className="h-4 w-4" />
          </a>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">50 Under 50 in AI</h2>
          <p className="text-muted-foreground leading-relaxed">
            Recognition for the work in youth AI development and sovereign systems.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/media/ZEN50under50.jpg"
                alt="50 Under 50 in AI group"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 384px"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/media/50under50.jpg"
                alt="50 Under 50 award"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 384px"
              />
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">AI Pioneer Program</h2>
          <p className="text-muted-foreground leading-relaxed">
            Leading youth AI development. Students build and ship real tools. The first of its kind in the U.S.
          </p>
          <a href="https://www.zenai.world/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Learn about the Pioneer Program <ArrowRight className="h-4 w-4" />
          </a>
        </section>
      </div>
    </div>
  );
}
