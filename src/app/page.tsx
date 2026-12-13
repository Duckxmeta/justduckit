import Link from "next/link";
import { ArrowRight, MapPin, Feather, Sunrise, Cpu, Users } from "lucide-react";

export default function Home() {
  const paths = [
    {
      icon: MapPin,
      title: "Travel",
      body: "Place-based films. The road, the stories, the ground-level work.",
      href: "/travel",
      cta: "See the travel",
    },
    {
      icon: Feather,
      title: "Retreat",
      body: "Authentic camping and retreat experiences. Rebuild relationships with yourself and others.",
      href: "/retreat",
      cta: "The retreat",
    },
    {
      icon: Sunrise,
      title: "Morning",
      body: "Daily Awakening Alpha with Vee. 7am–9am EST. Start the day locked in.",
      href: "/morning",
      cta: "Join the morning",
    },
    {
      icon: Cpu,
      title: "Zen",
      body: "USSI systems that save time. Arsenal. AI Pioneer Program.",
      href: "/zen",
      cta: "The systems",
    },
    {
      icon: Users,
      title: "Doginal Dogs",
      body: "The community, the events, the network that scales the work.",
      href: "/doginaldogs",
      cta: "The pack",
    },
  ];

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
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <p className="text-sm font-mono uppercase tracking-widest text-primary">Chief Duck Officer</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-foreground">
            Authentic retreats. Real care. Better relationships.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-foreground font-medium">
            Place-based films from the road. Sanctuary and camping experiences that rebuild how you relate to yourself and the people around you. Daily morning Spaces. Systems that cut the noise. The pack that makes it scale.
          </p>
          <p className="text-sm text-muted-foreground">
            Based in Tennessee. Available wherever the work is.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/retreat"
              className="flex items-center gap-2 rounded-xl bg-primary text-black font-semibold text-sm px-5 py-3 hover:bg-primary-hover transition cursor-pointer"
            >
              <span>The retreat</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/travel"
              className="text-sm font-medium text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
            >
              Travel films
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {paths.map((p) => {
            const Icon = p.icon;
            return (
              <Link key={p.title} href={p.href} className="block">
                <div className="rounded-2xl border border-border p-5 space-y-2 h-full hover:border-primary/40 transition">
                  <Icon className="h-5 w-5 text-primary" />
                  <h2 className="text-base font-semibold text-foreground">{p.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                  <span className="text-sm font-semibold text-primary inline-flex items-center gap-1">
                    {p.cta} <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 border-t border-border/50 pt-10 max-w-2xl mx-auto text-sm text-muted-foreground leading-relaxed text-center">
          <p>
            Chief Duck Officer. The ground for mental clarity, real connection, and care that doesn’t perform.
          </p>
        </div>
      </div>
    </div>
  );
}
