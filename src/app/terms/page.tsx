import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "TechPoint Kenya's terms of service. Read our service agreement covering repair warranties, liability, and customer responsibilities.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white py-24 px-6">
      <div className="max-w-3xl mx-auto prose prose-gray">
        <h1 className="text-4xl font-black text-secondary tracking-tighter">Terms of Service</h1>
        <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Last updated: March 2026</p>

        <h2>1. Service Agreement</h2>
        <p>By submitting a repair request through TechPoint Kenya, you agree to these terms of service. TechPoint Kenya provides computer, laptop, and MacBook repair services through our network of certified service points across Kenya.</p>

        <h2>2. Repair Process</h2>
        <ul>
          <li><strong>Diagnostics:</strong> All repairs begin with a free diagnostic assessment. You will receive a quote before any repair work begins.</li>
          <li><strong>Authorization:</strong> No repair work will be performed without your explicit approval of the quoted price.</li>
          <li><strong>Turnaround:</strong> Estimated repair times are provided as guidelines and may vary based on parts availability and repair complexity.</li>
        </ul>

        <h2>3. Warranty</h2>
        <p>All repairs performed by TechPoint Kenya include a <strong>90-day warranty</strong> covering:</p>
        <ul>
          <li>Defects in replacement parts installed by our technicians.</li>
          <li>Workmanship issues related to the specific repair performed.</li>
        </ul>
        <p>The warranty does not cover:</p>
        <ul>
          <li>Physical damage, liquid damage, or misuse occurring after the repair.</li>
          <li>Issues unrelated to the original repair service.</li>
          <li>Devices that have been modified or repaired by third parties after our service.</li>
        </ul>

        <h2>4. Pricing and Payment</h2>
        <p>All prices quoted are in Kenyan Shillings (KES) and include parts and labor unless otherwise stated. Payment is due upon completion of the repair. We accept M-Pesa, bank transfer, and cash payments.</p>

        <h2>5. No Fix, No Fee</h2>
        <p>If we are unable to repair your device after diagnosis, you will not be charged for the repair attempt. A diagnostic fee may apply for devices that are beyond economical repair, which will be communicated before assessment.</p>

        <h2>6. Data Responsibility</h2>
        <p>While we take every precaution to protect your data during repairs, TechPoint Kenya is not liable for data loss. We strongly recommend backing up all data before submitting your device for repair. Our technicians will not access personal files unless required for diagnostic purposes.</p>

        <h2>7. Device Collection and Storage</h2>
        <p>Devices must be collected within 30 days of repair completion notification. TechPoint Kenya is not responsible for devices left uncollected beyond 60 days after notification of repair completion.</p>

        <h2>8. Limitation of Liability</h2>
        <p>TechPoint Kenya's liability is limited to the cost of the repair service performed. We are not liable for indirect, incidental, or consequential damages arising from the use of our services.</p>

        <h2>9. Dispute Resolution</h2>
        <p>Any disputes arising from these terms will first be addressed through our customer support team. If unresolved, disputes will be governed by the laws of Kenya and subject to the jurisdiction of Kenyan courts.</p>

        <h2>10. Contact</h2>
        <p>For questions about these terms, please visit our <Link href="/contact" className="text-primary hover:underline">Contact Page</Link> or email <strong>legal@techpoint.co.ke</strong>.</p>
      </div>
    </div>
  );
}
