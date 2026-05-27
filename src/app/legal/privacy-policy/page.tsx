"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <header className="text-center mb-12">
        <ShieldCheck className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-primary">
          Your Privacy Matters
        </h1>
        <p className="mt-4 text-xl text-foreground/80 max-w-3xl mx-auto text-balance">
          How we protect your data at CryptoShield
        </p>
      </header>

      <div className="max-w-3xl mx-auto space-y-8 bg-card p-6 sm:p-8 rounded-xl shadow-lg text-foreground/80">
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">1. Data Collection & Processing</h2>
          <p className="leading-relaxed text-balance">
            CryptoShield is designed as a client-side utility. Most calculations, including entropy evaluation, happen directly in your browser. We do not:
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Store or transmit your security tokens or passwords to our servers.</li>
              <li>Collect personally identifiable information (PII) like names or addresses.</li>
              <li>Track your individual usage patterns or session data.</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">2. How We Use Information</h2>
          <p className="leading-relaxed text-balance">
            The minimal data we might encounter is used solely for:
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Improving the accuracy of our cryptographic formulas.</li>
              <li>Optimizing the user interface for better accessibility.</li>
              <li>Monitoring site performance and stability.</li>
            </ul>
            We do not sell, trade, or share any data with third parties.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">3. Security Measures</h2>
          <p className="leading-relaxed text-balance">
            We prioritize your security by:
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Using HTTPS to encrypt all traffic between your browser and our site.</li>
              <li>Implementing client-side processing to keep sensitive inputs local to your machine.</li>
              <li>Regularly updating our libraries to patch potential vulnerabilities.</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">4. Cookies & Analytics</h2>
          <p className="leading-relaxed text-balance">
            We may use basic analytics to understand general traffic trends. These tools use cookies to provide anonymized data and do not identify you personally. You can disable cookies in your browser settings at any time.
          </p>
        </section>

        <p className="text-center font-semibold text-foreground/90 pt-4 border-t border-foreground/20">
          Last updated: May 20, 2026
        </p>
      </div>
    </div>
  );
}