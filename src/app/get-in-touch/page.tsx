import type { Metadata } from "next";
import SocialVisitForm from "@/components/SocialVisitForm";

export const metadata: Metadata = {
  title: "Get in touch",
  description: "Request a visit. Have a business, landmark, or story you want filmed? Reach out.",
  alternates: { canonical: "https://justduckit.xyz/get-in-touch" },
};

export default function GetInTouch() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      <div className="space-y-8">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Get in touch</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Have a business, landmark, or story you want filmed? Send a request.
          </p>
        </div>
        <SocialVisitForm />
      </div>
    </div>
  );
}
