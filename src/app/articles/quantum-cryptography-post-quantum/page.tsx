import { AdPlaceholder } from "@/components/ad-placeholder";

export default function ArticlePage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <AdPlaceholder variant="leaderboard" />
      <article className="mt-8">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-8">Quantum Cryptography and Post-Quantum Security</h1>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The theoretical foundation of modern public-key cryptography—specifically RSA and Elliptic Curve Cryptography (ECC)—rests on the presumed computational intractability of specific mathematical problems: integer factorization and discrete logarithms. For decades, these mathematical fortresses have withstood classical cryptanalysis. However, the horizon of cryptography is being reshaped by the imminent arrival of quantum computing. This article explores the mechanics of the quantum threat, the principles of Quantum Key Distribution (QKD), and the transition to Post-Quantum Cryptography (PQC).</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">1. The Quantum Threat: Shor's and Grover's Algorithms</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Quantum computers process information using qubits, which, unlike classical bits (0 or 1), can exist in superpositions of states and be entangled with one another. This allows quantum computers to perform massive parallel computations for specific types of algorithms.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">1.1 Shor's Algorithm (The End of Asymmetric Crypto)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">In 1994, Peter Shor formulated a quantum algorithm capable of solving integer factorization and discrete logarithms in polynomial time.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">For a classical computer using the General Number Field Sieve (GNFS), factoring a number $N$ takes sub-exponential time: $O(\exp(c (\log N)^{"{"}1/3{"}"} (\log \log N)^{"{"}2/3{"}"}))$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Shor's algorithm, running on a sufficiently large and stable quantum computer, can factor $N$ in polynomial time: $O((\log N)^3)$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">This means that a Cryptographically Relevant Quantum Computer (CRQC) could break an RSA-2048 or ECC-256 key in minutes or hours, rather than millions of years. Every protocol relying on these algorithms (TLS, SSH, IPsec, Bitcoin) would be instantly compromised.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">1.2 Grover's Algorithm (The Weakening of Symmetric Crypto)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">In 1996, Lov Grover introduced a quantum search algorithm that invert functions faster than classical brute-force.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">While a classical brute-force attack on an $n$-bit symmetric key takes $O(2^n)$ operations, Grover's algorithm reduces this to $O(2^{"{"}n/2{"}"})$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">This effectively halves the security bit-strength of symmetric ciphers and hash functions. AES-128 is reduced to 64 bits of quantum security (vulnerable), but AES-256 is reduced to 128 bits (still highly secure). Therefore, symmetric cryptography survives the quantum era simply by doubling key lengths.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">2. Quantum Cryptography: Quantum Key Distribution (QKD)</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">While quantum computers threaten cryptography, quantum mechanics also offers a perfectly secure solution. <strong>Quantum Key Distribution (QKD)</strong> uses the principles of quantum mechanics to establish a shared symmetric key between two parties, providing absolute theoretical security regardless of the adversary's computational power.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.1 The BB84 Protocol</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The most famous QKD protocol is BB84. It relies on the Heisenberg Uncertainty Principle and the no-cloning theorem, which state that measuring a quantum state inevitably alters it, and unknown quantum states cannot be perfectly copied.</p>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li>Alice sends a sequence of individual photons to Bob over a fiber optic cable. Each photon's polarization (e.g., rectilinear or diagonal) represents a bit (0 or 1).</li>
          <li>Bob randomly selects a basis (filter) to measure each photon.</li>
          <li>After transmission, Alice and Bob communicate over a classical public channel to compare the bases they used (but not the bit values).</li>
          <li>They discard the bits where they used different bases. The remaining bits form the shared secret key.</li>
        </ol>
        <p className="leading-7 [&:not(:first-child)]:mt-6">If an eavesdropper (Eve) intercepts the photons, she must measure them. Because she doesn't know Alice's basis, Eve will guess wrong $50\%$ of the time, altering the photon's state. When Alice and Bob compare a subset of their keys for errors, they will detect a high error rate (quantum Bit Error Rate, QBER), revealing Eve's presence. They discard the compromised key and try again.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.2 Limitations of QKD</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">While theoretically perfect, QKD is practically difficult. It requires dedicated, expensive fiber-optic hardware, suffers from distance limitations (photons degrade over distance without quantum repeaters), and is difficult to route in traditional multipoint networks.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">3. Post-Quantum Cryptography (PQC)</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Because QKD requires new physical infrastructure, the practical global solution is <strong>Post-Quantum Cryptography (PQC)</strong>. PQC refers to classical, math-based algorithms that can run on standard computers but are believed to be mathematically secure against both classical and quantum attacks.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">NIST has spent years evaluating and standardizing PQC algorithms. The leading candidates are based on completely different mathematical structures than RSA or ECC.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.1 Lattice-Based Cryptography</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The most prominent PQC algorithms (like CRYSTALS-Kyber for key exchange and CRYSTALS-Dilithium for signatures) rely on Lattice problems, specifically Learning With Errors (LWE).</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">In a 2D lattice, finding the closest intersection point to a given random coordinate is trivial. But in a lattice with 500 or 1000 dimensions, the <strong>Shortest Vector Problem (SVP)</strong> and <strong>Closest Vector Problem (CVP)</strong> become intensely difficult. Neither classical nor quantum algorithms have shown significant efficiency in solving high-dimensional lattice problems.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.2 Hash-Based Signatures</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Hash-based algorithms (like SPHINCS+) use only symmetric cryptographic primitives (hash functions) to construct digital signatures. Their security is extremely well-understood, as it relies purely on the collision resistance of hashes like SHA-256. However, they generally produce larger signature sizes and some variants are "stateful," meaning the signer must keep track of how many signatures they have generated.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.3 Code-Based and Isogeny-Based Cryptography</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Other families include Code-Based cryptography (e.g., Classic McEliece, based on the difficulty of decoding general linear codes) and Isogeny-Based cryptography (which maps walks between elliptic curves).</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">4. The Transition ("Harvest Now, Decrypt Later")</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The transition to PQC is urgent due to the "Harvest Now, Decrypt Later" threat. Nation-state adversaries are currently intercepting and storing massive volumes of encrypted internet traffic. While they cannot decrypt it today, they will retroactively decrypt it the moment a CRQC becomes available. Data with long-term sensitivity (state secrets, medical records, financial data) encrypted today with RSA or ECC is already compromised if it was intercepted.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Consequently, organizations are beginning to implement <strong>Hybrid Key Exchange</strong> in TLS 1.3, where an ECC key exchange (for current classical security) is combined with a Lattice-based key exchange (for future quantum security), ensuring the connection is secure as long as at least one of the underlying mathematical problems remains unbroken.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">5. Conclusion</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The quantum era represents the most profound shift in the history of cryptography. While Shor's algorithm spells the definitive end for integer factorization and discrete logarithms, the cryptographic community's proactive shift to Post-Quantum Cryptography ensures that the digital world will remain secure. By transitioning from prime numbers to multi-dimensional lattices, we are fortifying our digital infrastructure against the unimaginable computing power of tomorrow.</p>
      </article>
      <AdPlaceholder variant="banner" className="mt-12" />
    </div>
  );
}
