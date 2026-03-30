import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Join Our Tech Support Network",
  description: "Join Kenya's leading computer repair platform. We are looking for master technicians and operations experts to build the future of tech in East Africa.",
  alternates: {
    canonical: "/careers",
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
