import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Get a Free Repair Quote",
  description: "Request an instant estimate for your computer, MacBook, or laptop repair. Affordable pricing and expert diagnostics in Kenya.",
  alternates: {
    canonical: "/quote",
  },
};

export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
