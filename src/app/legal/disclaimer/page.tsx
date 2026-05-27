import { ShieldAlert } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <header className="text-center mb-12">
        <ShieldAlert className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-primary">
          Disclaimer
        </h1>
        <p className="mt-4 text-xl text-foreground/80 max-w-3xl mx-auto text-balance">
          Last Updated: May 20, 2026
        </p>
      </header>

      <div className="max-w-3xl mx-auto space-y-8 bg-card p-6 sm:p-8 rounded-xl shadow-lg text-foreground/80">
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Welcome to CryptoShield</h2>
          <p className="leading-relaxed text-balance">
            A platform dedicated to providing cryptographic analysis and information theory resources. This disclaimer outlines the purpose and limitations of our content to ensure you use our tools with confidence and clarity.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">1. Informational & Educational Use Only</h2>
          <p className="leading-relaxed text-balance">
            All content on CryptoShield — including entropy calculators, security articles, and cryptographic tools — is provided for general informational and educational purposes only. It is not intended as, nor should it be considered, professional security advice, legal guidance, or a guarantee of absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">2. Not a Substitute for Professional Security Audits</h2>
          <p className="leading-relaxed text-balance">
            We do not provide personalized security recommendations. The information on this site should not replace a professional security audit or consultation with a certified cybersecurity expert. Always seek professional guidance for critical security implementations.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">3. Accuracy and Limitations of Entropy</h2>
          <p className="leading-relaxed text-balance">
            While we strive to deliver accurate, mathematically sound calculations based on Shannon's Entropy, entropy is only one measure of security. A high entropy score does not guarantee that a token is immune to all forms of attack (e.g., side-channel attacks, social engineering, or implementation flaws).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">4. Responsibility of the User</h2>
          <p className="leading-relaxed text-balance">
            By using our content, you acknowledge that security implementation is your responsibility. You are responsible for evaluating the context in which you use these tools and ensuring that your security practices meet your specific requirements.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">5. No Liability Assumed</h2>
          <p className="leading-relaxed text-balance">
            CryptoShield, its creators, and affiliates shall not be held liable for any security breaches, data loss, or damages arising from the use of our materials or tools. We provide resources with care — but your security remains your responsibility.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">6. External Links</h2>
          <p className="leading-relaxed text-balance">
            Our site may include links to third-party websites for informational purposes. These links do not constitute endorsement, and we are not responsible for their content, privacy policies, or practices.
          </p>
        </section>

        <p className="text-center font-semibold text-foreground/90 pt-4">
          By using CryptoShield, you acknowledge that you have read, understood, and agreed to this disclaimer. If you do not agree, please discontinue use of the platform.
        </p>

        <p className="text-center font-semibold text-foreground/90 pt-4">
          We’re committed to supporting the security community with transparency and technical integrity.
        </p>
      </div>
    </div>
  );
}