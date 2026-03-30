import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Our Sustainability Commitment",
  description: "Learn how TechPoint Kenya is fighting e-waste and building a circular economy through professional repair and certified recycling.",
  alternates: {
    canonical: "/sustainability",
  },
};

export default function SustainabilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
