import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description: "Chief Duck Officer. Authentic retreats and sanctuary work that rebuild relationships with yourself and others.",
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
              alt="Chief Duck Officer"
              fill
              className="object-cover object-top"
              sizes="160px"
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Chief Duck Officer</h1>
            <p className="text-muted-foreground">Kyle Kinkin · Duck · @Ducksonx</p>
          </div>
        </div>

        <div className="relative aspect-[4/5] max-w-md mx-auto overflow-hidden rounded-2xl border border-border">
          <Image
            src="/media/Duck-dog.jpeg"
            alt="Duck with dog"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 448px"
          />
        </div>

        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            Chief Duck Officer holds the market for authentic retreat and camping experiences that rebuild relationships — with yourself and with the people around you.
          </p>
          <p>
            The work started with the animals. Domestic ducks that needed real care turned into Decent Ducks Sanctuary. That same ground became the place for people who need the same thing: time away from the noise, hands in the work, and conversations that matter.
          </p>
          <p>
            The Doginal Dogs community scaled it. Events, Spaces, and a network that shows up. The films document the places. The systems cut the busywork. The through-line stays the same: better relationships, clearer head, real care.
          </p>
          <p>
            Based in Tennessee. Available on the road. The position is held.
          </p>
        </div>
      </div>
    </div>
  );
}
