import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "TechPoint Kenya's privacy policy. Learn how we collect, use, and protect your personal information when using our computer repair services.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-24 px-6">
      <div className="max-w-3xl mx-auto prose prose-gray">
        <h1 className="text-4xl font-black text-secondary tracking-tighter">Privacy Policy</h1>
        <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Last updated: March 2026</p>

        <h2>1. Information We Collect</h2>
        <p>When you use TechPoint Kenya services, we may collect the following personal information:</p>
        <ul>
          <li><strong>Contact Information:</strong> Name, email address, and phone number provided when booking a repair or submitting an inquiry.</li>
          <li><strong>Device Information:</strong> Device type, brand, model, and description of the issue you report.</li>
          <li><strong>Location Data:</strong> County and town you select for service delivery.</li>
          <li><strong>Usage Data:</strong> Pages visited, browser type, and interaction data collected through analytics.</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Process and manage your repair requests.</li>
          <li>Communicate with you about your repair status and service updates.</li>
          <li>Improve our services and website experience.</li>
          <li>Send promotional communications (only with your consent).</li>
        </ul>

        <h2>3. Data Protection</h2>
        <p>We implement industry-standard security measures to protect your personal data, including encrypted connections (HTTPS), secure server infrastructure, and strict access controls. We do not sell or rent your personal information to third parties.</p>

        <h2>4. Cookies and Analytics</h2>
        <p>We use Google Analytics to understand how visitors interact with our website. This service may use cookies to collect anonymized usage data. You can control cookie preferences through your browser settings.</p>

        <h2>5. Data Retention</h2>
        <p>We retain your personal information only for as long as necessary to fulfill the purposes described in this policy, comply with legal obligations, and resolve disputes. Repair records are retained for the duration of the warranty period plus 12 months.</p>

        <h2>6. Your Rights</h2>
        <p>Under the Kenya Data Protection Act (2019), you have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you.</li>
          <li>Request correction of inaccurate data.</li>
          <li>Request deletion of your personal data.</li>
          <li>Object to processing of your data for marketing purposes.</li>
        </ul>

        <h2>7. Third-Party Services</h2>
        <p>We use the following third-party services that may process your data:</p>
        <ul>
          <li><strong>Convex:</strong> Database hosting for repair request management.</li>
          <li><strong>Google Analytics:</strong> Website usage analytics.</li>
        </ul>

        <h2>8. Contact Us</h2>
        <p>If you have questions about this privacy policy or wish to exercise your data rights, please contact us:</p>
        <ul>
          <li>Email: <strong>privacy@techpoint.co.ke</strong></li>
          <li>Visit our <Link href="/contact" className="text-primary hover:underline">Contact Page</Link></li>
        </ul>

        <h2>9. Changes to This Policy</h2>
        <p>We may update this privacy policy periodically. Changes will be posted on this page with an updated revision date. Continued use of our services after changes constitutes acceptance of the updated policy.</p>
      </div>
    </div>
  );
}
