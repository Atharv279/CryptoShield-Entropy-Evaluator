import { ShieldAlert } from 'lucide-react';

export default function RightsPage() {
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <header className="text-center mb-12">
        <ShieldAlert className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-primary">
          Content Rights & Usage
        </h1>
        <p className="mt-4 text-xl text-foreground/80 max-w-3xl mx-auto text-balance">
          Guidelines for enjoying and sharing CryptoShield materials responsibly
        </p>
      </header>

      <div className="max-w-3xl mx-auto space-y-8 bg-card p-6 sm:p-8 rounded-xl shadow-lg text-foreground/80">
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">1. Our Original Content</h2>
          <p className="leading-relaxed text-balance">
            All cryptographic calculators, security articles, research papers, and educational guides created by CryptoShield are crafted with technical precision to support the security community. Feel free to use them for personal or educational growth, but please reach out if you'd like to share or repurpose them beyond personal use.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">2. Brand Protection</h2>
          <p className="leading-relaxed text-balance">
            The CryptoShield name, logo, and visual identity represent our commitment to security, accuracy, and trust. If you'd like to collaborate or use our branding in a professional context, we'd love to hear from you to explore a formal partnership.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">3. Fair Use Policy</h2>
          <p className="leading-relaxed text-balance">
            We encourage you to:
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Share links to our tools and articles to educate others.</li>
              <li>Reference our data and analysis in your research with proper credit.</li>
              <li>Use our calculators for non-commercial security evaluations.</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">4. Prohibited Uses</h2>
          <p className="leading-relaxed text-balance">
            To maintain the integrity of our resources, we kindly ask that you avoid:
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Reverse engineering or scraping our proprietary calculation logic.</li>
              <li>Reselling our security guides or tools as your own products.</li>
              <li>Using our content for commercial apps or websites without explicit permission.</li>
            </ul>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">5. User Contributions</h2>
          <p className="leading-relaxed text-balance">
            If you contribute to our community through feedback, bug reports, or research suggestions, you retain ownership of your ideas. We may feature your contributions (with credit) to improve our tools and resources.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">6. Copyright & Academic Requests</h2>
          <p className="leading-relaxed text-balance">
            If you're a security researcher, educator, or student, we'd be happy to discuss usage rights for academic or nonprofit purposes. Just reach out to our team with your request, and we'll work together to support your work.
          </p>
        </section>

        <p className="text-center font-semibold text-foreground/90 pt-4 border-t border-foreground/20">
          These guidelines are here to protect the quality of CryptoShield resources while encouraging responsible sharing and technical collaboration.
        </p>
      </div>
    </div>
  );
}