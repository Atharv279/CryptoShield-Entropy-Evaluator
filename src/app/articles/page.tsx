
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { AdPlaceholder } from "@/components/ad-placeholder";
import Link from "next/link";
import { BookOpen, ShieldCheck, Zap } from "lucide-react";

const articles = [
  {
    title: "Symmetric vs. Asymmetric Key Structures",
    description: "A deep dive into the two pillars of modern encryption.",
    slug: "symmetric-vs-asymmetric",
    category: "Basics"
  },
  {
    title: "Frequency Analysis Attacks",
    description: "Understanding and mitigating one of the oldest cryptographic attacks.",
    slug: "frequency-analysis",
    category: "Attacks"
  },
  {
    title: "Salt Generation Rules",
    description: "Best practices for robust password hashing and storage.",
    slug: "salt-generation-rules",
    category: "Hashing"
  },
  {
    title: "128-bit vs. 256-bit Encryption",
    description: "The mathematical difference and practical security implications.",
    slug: "128-vs-256-bit-encryption",
    category: "Theory"
  },
  {
    title: "Shannon Entropy in Cryptography",
    description: "Quantifying randomness in security systems.",
    slug: "shannon-entropy-cryptography",
    category: "Math"
  },
  {
    title: "Elliptic Curve Cryptography",
    description: "Principles and applications of ECC in modern protocols.",
    slug: "elliptic-curve-cryptography",
    category: "Advanced"
  },
  {
    title: "The Role of Prime Numbers in RSA",
    description: "Why large primes are the foundation of public-key security.",
    slug: "rsa-prime-numbers",
    category: "Math"
  },
  {
    title: "AES Internal Workings",
    description: "Inside the Advanced Encryption Standard algorithms.",
    slug: "aes-internal-workings",
    category: "Standards"
  },
  {
    title: "Digital Signatures",
    description: "Ensuring authenticity and non-repudiation in digital comms.",
    slug: "digital-signatures",
    category: "Auth"
  },
  {
    title: "Key Exchange Protocols",
    description: "From Diffie-Hellman to modern handshake standards.",
    slug: "key-exchange-protocols",
    category: "Protocols"
  },
  {
    title: "Quantum & Post-Quantum Cryptography",
    description: "Preparing for the threat of quantum computing.",
    slug: "quantum-cryptography-post-quantum",
    category: "Future"
  },
  {
    title: "Block Cipher Modes of Operation",
    description: "CBC, GCM, CTR and how they change encryption behavior.",
    slug: "block-cipher-modes",
    category: "Theory"
  },
  {
    title: "Hash Function Properties",
    description: "Collision resistance, pre-image resistance, and avalanche effects.",
    slug: "hash-functions-properties",
    category: "Hashing"
  },
  {
    title: "PKI Architecture",
    description: "The infrastructure behind certificates and trust.",
    slug: "pki-architecture",
    category: "Infrastructure"
  },
  {
    title: "Zero-Knowledge Proofs",
    description: "Proving knowledge without revealing the secret itself.",
    slug: "zero-knowledge-proofs",
    category: "Privacy"
  }
];

export default function ArticlesIndex() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Cryptographic Knowledge Base</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Deep technical dives into the mathematics and engineering behind modern security.
        </p>
      </div>

      <AdPlaceholder variant="leaderboard" className="mb-12" />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <Link href={`/articles/${article.slug}`} key={article.slug} className="group">
            <Card className="h-full hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded">
                    {article.category}
                  </span>
                  <BookOpen className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">{article.title}</CardTitle>
                <CardDescription>{article.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <AdPlaceholder variant="banner" className="mt-12" />
    </div>
  );
}
