import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact Our Repair Hubs",
  description: "Get in touch with TechPoint Kenya for professional hardware repairs. Find your nearest service hub and speak with our master technicians.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
