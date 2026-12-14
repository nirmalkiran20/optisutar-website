import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "LeadFlow CRM | Lead Management Software by Optisutar",
  },
  description:
    "Discover LeadFlow CRM by Optisutar. Organize contacts, manage follow-ups and track your lead management workflow in one place.",
  alternates: {
    canonical: "https://optisutar.com/leadflow-crm",
  },
  openGraph: {
    title: "LeadFlow CRM | Lead Management Software by Optisutar",
    description:
      "Discover LeadFlow CRM by Optisutar. Organize contacts, manage follow-ups and track your lead management workflow in one place.",
    url: "https://optisutar.com/leadflow-crm",
    siteName: "Optisutar",
    type: "website",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "LeadFlow CRM by Optisutar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LeadFlow CRM | Lead Management Software by Optisutar",
    description:
      "Discover LeadFlow CRM by Optisutar. Organize contacts, manage follow-ups and track your lead management workflow in one place.",
    images: ["/android-chrome-512x512.png"],
  },
};

export default function LeadFlowCrmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
