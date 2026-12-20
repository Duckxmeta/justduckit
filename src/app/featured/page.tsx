import type { Metadata } from "next";
import SocialVisitForm from "@/components/SocialVisitForm";

export const metadata: Metadata = {
  title: "Social",
  description: "All the places to find JustDuckIt, plus request a video or promotional visit.",
  alternates: { canonical: "https://justduckit.xyz/social" },
};

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12.98 2.61 1.49 4.1 1.6v3.29c-1.28.02-2.52-.3-3.61-1-.95-.66-1.7-1.59-2.1-2.67v8.83c.03 2.24-1.12 4.36-3.05 5.5-1.93 1.11-4.39 1.11-6.32 0-2.09-1.2-3.23-3.62-2.92-6.01.27-2.13 1.84-3.95 3.94-4.44.75-.17 1.53-.18 2.28-.01V12.5c-.8-.18-1.64-.1-2.4.21-1.39.57-2.33 1.94-2.38 3.44-.08 1.72.93 3.32 2.5 3.99 1.56.66 3.4.3 4.59-.92 1.02-1.04 1.25-2.62 1.21-4.04V.02z" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const YouTubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const links = [
  { name: "X", Icon: TwitterIcon, href: "https://x.com/ducksonx" },
  { name: "Instagram", Icon: InstagramIcon, href: "https://www.instagram.com/justduckits" },
  { name: "Facebook", Icon: FacebookIcon, href: "https://www.facebook.com/share/18Zh8XnFWX/" },
  { name: "TikTok", Icon: TikTokIcon, href: "https://www.tiktok.com/@ducksontiktok" },
  { name: "YouTube", Icon: YouTubeIcon, href: "https://youtube.com/@justduckits" },
];

export default function FeaturedAsSocial() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      <div className="space-y-12">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Social</h1>
          <p className="text-lg text-muted-foreground">Follow along, or request a video visit.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {links.map(({ name, Icon, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border p-6 hover:border-primary/40 transition"
            >
              <Icon className="h-8 w-8 text-foreground" />
              <span className="text-sm font-semibold text-foreground">{name}</span>
            </a>
          ))}
        </div>

        <SocialVisitForm />
      </div>
    </div>
  );
}
