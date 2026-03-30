import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Service Points & Locations",
  description: "Find your nearest TechPoint service point. With over 660+ locations across Kenya, expert hardware support is just around the corner.",
  alternates: {
    canonical: "/locations",
  },
};

export default function LocationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
