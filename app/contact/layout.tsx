import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Free SEO & Digital Marketing Audit",
  description:
    "Contact Optisutar for SEO, AI SEO, GEO, AEO, PPC, Google My Business, Reputation Management, Website Design and Social Media Marketing. Request a free audit or strategy call.",
  alternates: {
    canonical: "https://optisutar.com/contact",
  },
  openGraph: {
    title: "Contact Us | Optisutar",
    description:
      "Get in touch with Optisutar to discuss your goals and request a free SEO audit or 30-minute strategy call.",
    url: "https://optisutar.com/contact",
    siteName: "Optisutar",
    type: "website",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Contact Optisutar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Optisutar",
    description:
      "Get in touch with Optisutar to discuss your goals and request a free SEO audit or 30-minute strategy call.",
    images: ["/android-chrome-512x512.png"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
