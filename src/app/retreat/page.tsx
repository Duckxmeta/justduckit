import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Retreat",
  description: "Authentic retreat and camping experiences with Chief Duck Officer. Rebuild relationships with yourself and others through nature, care, and real time on the land.",
  alternates: { canonical: "https://justduckit.xyz/retreat" },
};

export default function Retreat() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <div className="space-y-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border">
          <Image
            src="/media/DDLRthumbnail.jpg"
            alt="Decent Duck’s Lake Retreat"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Retreat</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Authentic time on the land. Camping and retreat experiences designed to rebuild relationships — with yourself, with others, and with the animals that share the space.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Chief Duck Officer holds the ground for mental clarity and real connection. No performance. Just the work of being present: care for the sanctuary residents, quiet around the water, and conversations that don’t need an audience.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Decent Ducks is the ongoing sanctuary. The retreat side is the invitation to join it for a stretch — to slow down, reset, and leave with better relationships than you arrived with.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">On the land</h2>
          <p className="text-muted-foreground leading-relaxed">
            The actual residents. Bandit, Moxie, and the rest of the flock.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/media/Bandit-Moxie.jpeg"
                alt="Bandit and Moxie"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 384px"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/media/DucksIRL.jpeg"
                alt="Ducks at the sanctuary"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 384px"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Spring Retreat 2027</h2>
          <p className="text-muted-foreground leading-relaxed">
            Dogs & Ducks Lake Retreat. The ticket for the next one.
          </p>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border">
            <Image
              src="/media/DDLRticket2027.jpg"
              alt="Dogs & Ducks Lake Retreat 2027 ticket"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
          <div className="rounded-2xl border border-dashed border-border p-5 text-center">
            <p className="text-sm font-semibold text-foreground">Ticket link</p>
            <p className="text-sm text-muted-foreground mt-1">Coming soon. This is where the official ticket drop will live.</p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-4">
          <a href="https://adoptaduck.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Decent Ducks Sanctuary <ArrowRight className="h-4 w-4" />
          </a>
          <Link href="/duck" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Sanctuary details <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
