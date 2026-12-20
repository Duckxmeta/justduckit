import Link from "next/link";
import { ArrowRight, MapPin, Feather, Sunrise, Cpu, Users, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden min-h-screen">
      <div className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]">
        <div
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-amber-500/20 to-orange-500/20 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24 lg:px-8">
        {/* Hero */}
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <p className="text-sm font-mono uppercase tracking-widest text-primary">Chief Duck Officer</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-foreground">
            Travel content creator. Strong Doginal Dogs affiliation.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-foreground font-medium">
            This is the hub. Daily morning Spaces, place-based films, the sanctuary, the retreat, and the affiliations that support the work.
          </p>
          <p className="text-sm text-muted-foreground">
            Consistent daily Spaces are the best way to follow along or join.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/morning"
              className="flex items-center gap-2 rounded-xl bg-primary text-black font-semibold text-sm px-5 py-3 hover:bg-primary-hover transition cursor-pointer"
            >
              <span>Join the morning Space</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#affiliations"
              className="text-sm font-medium text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
            >
              Explore the hub
            </Link>
          </div>
        </div>

        {/* Morning Space — primary ongoing */}
        <section className="mt-16 max-w-2xl mx-auto text-center space-y-4">
          <Sunrise className="h-6 w-6 text-primary mx-auto" />
          <h2 className="text-2xl font-bold text-foreground">Daily morning Space</h2>
          <p className="text-muted-foreground leading-relaxed">
            Awakening Alpha with Vee. 7am–9am EST every day on CSN. Current events, a personal touch, and love. The most consistent way to show up with the brand.
          </p>
          <Link href="/morning" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            Full details <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        {/* Retreat */}
        <section className="mt-12 max-w-2xl mx-auto text-center space-y-4">
          <Feather className="h-6 w-6 text-primary mx-auto" />
          <h2 className="text-2xl font-bold text-foreground">Retreat</h2>
          <p className="text-muted-foreground leading-relaxed">
            Last spring’s pilot had strong results and real demand from the community. This year is the official first kickoff for more people. Authentic time on the land to rebuild relationships with yourself and others.
          </p>
          <Link href="/retreat" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            The retreat <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        {/* Affiliations grid */}
        <div id="affiliations" className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/travel" className="block">
            <div className="rounded-2xl border border-border p-5 space-y-2 h-full hover:border-primary/40 transition">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="text-base font-semibold text-foreground">Travel</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Place-based films from the road.</p>
              <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">See the travel <ArrowRight className="h-3 w-3" /></span>
            </div>
          </Link>

          <Link href="/duck" className="block">
            <div className="rounded-2xl border border-border p-5 space-y-2 h-full hover:border-primary/40 transition">
              <Heart className="h-5 w-5 text-primary" />
              <h3 className="text-base font-semibold text-foreground">Sanctuary</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Decent Ducks. Real care for the animals.</p>
              <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">The sanctuary <ArrowRight className="h-3 w-3" /></span>
            </div>
          </Link>

          <Link href="/zen" className="block">
            <div className="rounded-2xl border border-border p-5 space-y-2 h-full hover:border-primary/40 transition">
              <Cpu className="h-5 w-5 text-primary" />
              <h3 className="text-base font-semibold text-foreground">Zen</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Affiliate systems that save time and money.</p>
              <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">The systems <ArrowRight className="h-3 w-3" /></span>
            </div>
          </Link>

          <Link href="/doginaldogs" className="block">
            <div className="rounded-2xl border border-border p-5 space-y-2 h-full hover:border-primary/40 transition">
              <Users className="h-5 w-5 text-primary" />
              <h3 className="text-base font-semibold text-foreground">Doginal Dogs</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">The pack, the events, the network.</p>
              <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">The pack <ArrowRight className="h-3 w-3" /></span>
            </div>
          </Link>

          <a href="https://x.com/Ducksonx" target="_blank" rel="noopener noreferrer" className="block sm:col-span-2 lg:col-span-1">
            <div className="rounded-2xl border border-border p-5 space-y-2 h-full hover:border-primary/40 transition">
              <h3 className="text-base font-semibold text-foreground">Socials</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Find the daily presence and everything else in one place.</p>
              <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">X / @Ducksonx <ArrowRight className="h-3 w-3" /></span>
            </div>
          </a>
        </div>

        {/* Strong final CTA */}
        <div className="mt-16 border-t border-border/50 pt-10 max-w-2xl mx-auto text-center space-y-5">
          <h2 className="text-2xl font-bold text-foreground">The clearest way in</h2>
          <p className="text-muted-foreground leading-relaxed">
            Consistent daily Spaces. That is the concrete line. Show up in the morning and the rest of the brand becomes easy to follow.
          </p>
          <Link
            href="/morning"
            className="inline-flex items-center gap-2 rounded-xl bg-primary text-black font-semibold text-sm px-5 py-3 hover:bg-primary-hover transition"
          >
            <span>Join the morning Space</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
