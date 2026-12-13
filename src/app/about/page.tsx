import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description: "How Kyle Kinkin (Duck) started online, built with the pack, and focused on helping others and animals.",
  alternates: { canonical: "https://justduckit.xyz/about" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="relative h-40 w-40 overflow-hidden rounded-2xl border border-border shrink-0">
            <Image
              src="/media/kyle-bandit-sanctuary.jpg"
              alt="Kyle Kinkin"
              fill
              className="object-cover object-top"
              sizes="160px"
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground">About</h1>
            <p className="text-muted-foreground">Kyle Kinkin · Duck · @Ducksonx</p>
          </div>
        </div>

        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Started online making content and learning in public. The ducks came first — real animals that needed care — and that turned into Decent Ducks, both the sanctuary and the on-chain project.
          </p>
          <p>
            The Doginal Dogs community opened the next door. Partnerships, events, Spaces, and people who show up. That network made the work bigger than one person could carry alone.
          </p>
          <p>
            The through-line is the same: help where you can. Animals that get dumped. People trying to build. Places worth filming. Systems that save time instead of adding noise.
          </p>
          <p>
            Based in Tennessee. On the road when the work is. Still learning. Still building.
          </p>
        </div>
      </div>
    </div>
  );
}
