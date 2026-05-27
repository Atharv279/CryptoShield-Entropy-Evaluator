import { AdPlaceholder } from "@/components/ad-placeholder";

export default function ArticlePage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <AdPlaceholder variant="leaderboard" />
      <article className="mt-8">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-8">Key Exchange Protocols: Diffie-Hellman and Beyond</h1>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Symmetric encryption algorithms like AES are incredibly fast and secure, making them ideal for encrypting large volumes of data. However, they suffer from a fundamental flaw: the Key Distribution Problem. For Alice and Bob to communicate securely using AES, they must both possess the identical secret key. How can they share this key over the internet—a medium where every packet can be intercepted by an adversary—without the key itself being compromised? The solution lies in Key Exchange Protocols, beginning with the revolutionary Diffie-Hellman algorithm.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">1. The Key Distribution Problem</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Historically, keys had to be exchanged out-of-band. Military organizations used trusted couriers with locked briefcases carrying physical codebooks. In the digital age, this manual distribution is impossible to scale for billions of dynamic client-server connections.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">If Alice simply generates an AES key and sends it to Bob over an unencrypted channel, a Man-in-the-Middle (Eve) will intercept it. Eve can then passively decrypt all subsequent AES-encrypted traffic between Alice and Bob. We require a mathematical method where Alice and Bob can openly communicate to establish a shared secret, yet Eve, observing every message, cannot deduce that secret.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">2. The Diffie-Hellman Key Exchange (DHKE)</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Introduced by Whitfield Diffie and Martin Hellman in 1976 (based on concepts also developed by Ralph Merkle and British intelligence), DHKE was the first published practical solution to the key exchange problem, giving birth to public-key cryptography.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.1 The Mathematical Mechanism</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">DHKE relies on modular arithmetic and the difficulty of the <strong>Discrete Logarithm Problem</strong>.</p>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>Public Parameters:</strong> Alice and Bob publicly agree on a large prime modulus $p$ and a base integer $g$ (a primitive root modulo $p$). Eve knows $p$ and $g$.</li>
          <li><strong>Private Selections:</strong></li>
        </ol>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li>Alice selects a random, secret integer $a$.</li>
          <li>Bob selects a random, secret integer $b$.</li>
        </ul>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>Public Computations:</strong></li>
        </ol>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li>Alice computes her public value $A = g^a \pmod p$.</li>
          <li>Bob computes his public value $B = g^b \pmod p$.</li>
        </ul>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>Exchange:</strong> Alice sends $A$ to Bob. Bob sends $B$ to Alice. Eve intercepts $A$ and $B$.</li>
          <li><strong>Secret Derivation:</strong></li>
        </ol>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li>Alice takes Bob's public value $B$ and computes $S = B^a \pmod p$.</li>
          <li>Bob takes Alice's public value $A$ and computes $S = A^b \pmod p$.</li>
        </ul>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.2 Why the Shared Secret Matches</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Both Alice and Bob arrive at the exact same value $S$ due to the properties of exponents:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ \text{"{"}Alice computes: {"}"} S \equiv (g^b)^a \equiv g^{"{"}ba{"}"} \pmod p $$</div>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ \text{"{"}Bob computes: {"}"} S \equiv (g^a)^b \equiv g^{"{"}ab{"}"} \pmod p $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Since $g^{"{"}ab{"}"} = g^{"{"}ba{"}"}$, they now share a secret key $S$.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.3 Why Eve Fails</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Eve possesses $p$, $g$, $A$ ($g^a \pmod p$), and $B$ ($g^b \pmod p$). To compute the secret $S = g^{"{"}ab{"}"} \pmod p$, Eve must extract either $a$ from $A$ or $b$ from $B$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">This requires solving the Discrete Logarithm Problem: finding the exponent $x$ such that $g^x \equiv Y \pmod p$. For sufficiently large primes (e.g., 2048-bit), this is computationally infeasible.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">3. Vulnerabilities and Ephemeral Keys</h2>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.1 The Man-in-the-Middle Attack</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Standard DHKE provides no authentication. Eve can intercept Alice's $A$, generate her own private $e$, and send $E = g^e \pmod p$ to Bob, pretending to be Alice. Eve does the same to Alice, pretending to be Bob. Alice and Eve share one key; Bob and Eve share another. Eve acts as a transparent proxy, decrypting and re-encrypting all traffic.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6"><strong>Mitigation:</strong> To thwart MITM attacks, key exchanges must be authenticated. In protocols like TLS, the server digitally signs its public DH parameters ($B$) using its RSA or ECDSA private key. The client verifies this signature against the server's certificate.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.2 Forward Secrecy and DHE</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">If Alice and Bob use the same private values ($a$ and $b$) for every session (Static DH), a future compromise of those private keys would allow an adversary to decrypt all past recorded sessions.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">To ensure <strong>Perfect Forward Secrecy (PFS)</strong>, modern protocols use <strong>Ephemeral Diffie-Hellman (DHE)</strong>. For every single session, new, random private values $a$ and $b$ are generated. The shared secret $S$ is used to derive a session key, and then $a$, $b$, and $S$ are immediately discarded from memory. Even if a server's long-term identity key is compromised years later, past traffic remains secure because the ephemeral keys used to encrypt it no longer exist.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">4. Elliptic Curve Diffie-Hellman (ECDH)</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Standard DH uses modular exponentiation with massive integers, which is computationally expensive. <strong>ECDH</strong> adapts the Diffie-Hellman protocol to Elliptic Curve Cryptography.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Instead of computing $g^a \pmod p$, ECDH relies on elliptic curve point multiplication: $Q_A = a \cdot G$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The shared secret is the point $S = a \cdot Q_B = b \cdot Q_A = (ab) \cdot G$. The x-coordinate of this point is used to derive the AES key.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">ECDH, specifically its ephemeral variant <strong>ECDHE</strong>, is the dominant key exchange mechanism on the modern internet (e.g., curve X25519) due to its high speed and minimal bandwidth requirements.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">5. Beyond DH: KEMs and Post-Quantum</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">While ECDHE is currently secure, Shor's algorithm running on a future quantum computer will easily solve the Elliptic Curve Discrete Logarithm Problem, breaking all DH and ECDH exchanges.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The cryptographic community is currently transitioning to Post-Quantum Cryptography (PQC). NIST is standardizing new <strong>Key Encapsulation Mechanisms (KEMs)</strong>, such as Kyber (based on lattice cryptography/Module-LWE). Unlike Diffie-Hellman's mutual mathematical derivation, KEMs function more like traditional asymmetric encryption: the client uses the server's public key to securely encapsulate a randomly generated symmetric key and sends it to the server, which decapsulates it. These lattice-based mathematical structures are believed to be resistant to both classical and quantum cryptanalysis.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">6. Conclusion</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Key exchange protocols bridge the critical gap between public and private networks. By enabling the secure negotiation of symmetric keys over entirely transparent channels, algorithms like Diffie-Hellman laid the foundation for secure internet protocols like IPsec, SSH, and TLS. As technology evolves from modular arithmetic to elliptic curves and toward post-quantum lattices, the objective remains the same: sharing a secret in a room full of eavesdroppers.</p>
      </article>
      <AdPlaceholder variant="banner" className="mt-12" />
    </div>
  );
}
