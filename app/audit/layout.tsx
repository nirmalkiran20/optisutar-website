import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free SEO Audit Tool | PageSpeed & Technical Check",
  description:
    "Run a free instant SEO audit with Optisutar. Check PageSpeed scores, Core Web Vitals, meta tags, broken links and optional competitor comparison.",
  alternates: {
    canonical: "https://optisutar.com/audit",
  },
  openGraph: {
    title: "Free SEO Audit Tool | Optisutar",
    description:
      "Run an instant SEO audit to check PageSpeed scores, Core Web Vitals, meta tags, broken links and competitor scores.",
    url: "https://optisutar.com/audit",
    siteName: "Optisutar",
    type: "website",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "Optisutar Free SEO Audit Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free SEO Audit Tool | Optisutar",
    description:
      "Run an instant SEO audit to check PageSpeed scores, Core Web Vitals, meta tags, broken links and competitor scores.",
    images: ["/android-chrome-512x512.png"],
  },
};

export default function AuditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
