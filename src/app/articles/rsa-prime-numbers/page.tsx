import { AdPlaceholder } from "@/components/ad-placeholder";

export default function ArticlePage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <AdPlaceholder variant="leaderboard" />
      <article className="mt-8">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-8">The Role of Prime Numbers in RSA Encryption</h1>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The RSA (Rivest-Shamir-Adleman) algorithm is arguably the most famous asymmetric cryptographic system in history. For decades, it has served as the bedrock of digital signatures, secure key exchange, and secure web browsing. At the very heart of RSA's security and operational mechanics lies the fundamental mathematics of prime numbers. This article dissects the generation, utilization, and indispensable role of prime numbers in RSA encryption.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">1. Prime Numbers: The Building Blocks</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">A prime number is an integer greater than 1 that has no positive divisors other than 1 and itself. In RSA, we deal with exceptionally large prime numbers, typically hundreds of digits long (e.g., 2048-bit or 4096-bit primes).</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The security of RSA rests on a mathematical asymmetry: it is computationally trivial to multiply two large prime numbers together, but it is computationally infeasible to take their product and factor it back into the original primes. This is known as the <strong>Integer Factorization Problem</strong>.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">2. RSA Key Generation Workflow</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The generation of an RSA keypair ($pk$, $sk$) follows a strict mathematical procedure heavily reliant on primes.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">Step 1: Prime Generation</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Two distinct, large, randomly generated prime numbers, $p$ and $q$, are chosen. For a 2048-bit RSA key, $p$ and $q$ will each be roughly 1024 bits long. They must be kept strictly secret.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">Step 2: The Modulus</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Compute the modulus $N$:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ N = p \times q $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">$N$ is used as the modulus for both the public and private keys. The length of $N$, expressed in bits, is the "key length" of the RSA system (e.g., 2048 bits).</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">Step 3: Euler's Totient Function</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Compute Euler's totient function, $\phi(N)$, which counts the positive integers up to $N$ that are relatively prime to $N$. Because $p$ and $q$ are prime, calculating $\phi(N)$ is trivial *only if you know $p$ and $q$*:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ \phi(N) = (p - 1)(q - 1) $$</div>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">Step 4: Public Exponent</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Choose an integer $e$ such that $1 &lt; e &lt; \phi(N)$ and $e$ is coprime to $\phi(N)$ (i.e., $\gcd(e, \phi(N)) = 1$). Commonly, $e = 65537$ ($2^{"{"}16{"}"} + 1$) is chosen for its efficiency in encryption and resistance to certain attacks.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The <strong>Public Key</strong> is the pair $(N, e)$.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">Step 5: Private Exponent</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Determine the private exponent $d$ as the modular multiplicative inverse of $e$ modulo $\phi(N)$.</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ d \equiv e^{"{"}-1{"}"} \pmod{"{"}\phi(N){"}"} $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">This means $d$ satisfies the congruence relation:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ e \cdot d \equiv 1 \pmod{"{"}\phi(N){"}"} $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">$d$ is calculated efficiently using the Extended Euclidean Algorithm.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The <strong>Private Key</strong> is the pair $(N, d)$. Once $d$ is generated, $p$, $q$, and $\phi(N)$ must be securely destroyed or protected, as they allow the derivation of $d$.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">3. Encryption and Decryption Mechanics</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">With the keys generated, the encryption and decryption processes operate via modular exponentiation.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6"><strong>Encryption:</strong> A plaintext message $m$ (represented as an integer $0 \leq m &lt; N$) is encrypted to ciphertext $c$ using the public key:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ c \equiv m^e \pmod{"{"}N{"}"} $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6"><strong>Decryption:</strong> The ciphertext $c$ is decrypted back to $m$ using the private key:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ m \equiv c^d \pmod{"{"}N{"}"} $$</div>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.1 Why Decryption Works: Euler's Theorem</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The mathematical guarantee that $c^d \pmod{"{"}N{"}"}$ will equal $m$ is provided by Euler's Theorem.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Recall that $e \cdot d \equiv 1 \pmod{"{"}\phi(N){"}"}$, meaning $e \cdot d = 1 + k \cdot \phi(N)$ for some integer $k$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Substituting $c$ in the decryption equation:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ c^d \equiv (m^e)^d \equiv m^{"{"}e \cdot d{"}"} \equiv m^{"{"}1 + k \cdot \phi(N){"}"} \equiv m \cdot (m^{"{"}\phi(N){"}"})^k \pmod{"{"}N{"}"} $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">By Euler's Theorem, if $m$ and $N$ are coprime, $m^{"{"}\phi(N){"}"} \equiv 1 \pmod{"{"}N{"}"}$. Therefore:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ m \cdot (1)^k \equiv m \pmod{"{"}N{"}"} $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">(If $m$ and $N$ are not coprime, which is statistically improbable, the Chinese Remainder Theorem guarantees the congruence still holds).</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">4. The Vulnerability: Factoring N</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">An attacker intercepting the public key has access to $N$ and $e$. To decrypt messages or forge signatures, they must derive $d$. To find $d$, they must calculate $\phi(N)$. To calculate $\phi(N) = (p-1)(q-1)$, they must know $p$ and $q$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Therefore, the entire security of RSA reduces to factoring $N$ back into $p$ and $q$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Currently, the most efficient classical algorithm for factoring large integers is the General Number Field Sieve (GNFS). The complexity of GNFS is sub-exponential:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ \exp\left(\left(\sqrt[3]{"{"}\frac{"{"}64{"}"}{"{"}9{"}"}{"}"} + o(1)\right)(\ln N)^{"{"}1/3{"}"}(\ln \ln N)^{"{"}2/3{"}"}\right) $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Because the time required scales sub-exponentially with the size of $N$, cryptographers simply increase the bit-length of the primes (from 1024 to 2048 to 4096) to outpace advances in classical computing power.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">5. Prime Generation in Practice</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Generating 1024-bit primes is not trivial. You cannot simply divide a massive number by all preceding numbers to check for primality. Instead, probabilistic primality tests are used.</p>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>Generate a random odd integer $p$.</strong></li>
          <li><strong>Fast division check:</strong> Ensure $p$ is not divisible by small primes (2, 3, 5, 7, 11...).</li>
          <li><strong>Miller-Rabin Primality Test:</strong> A probabilistic algorithm that determines if a number is composite or "probably prime."</li>
        </ol>
        <p className="leading-7 [&:not(:first-child)]:mt-6">By running the Miller-Rabin test $k$ times with different random bases, the probability of falsely identifying a composite number as prime becomes $4^{"{"}-k{"}"}$. In standard cryptographic implementations, $k$ is chosen to be around 40 or 64, making the chance of a false prime infinitesimally small (e.g., $2^{"{"}-128{"}"}$).</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">6. Conclusion</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Prime numbers are not merely abstract concepts in number theory; they are the structural load-bearing pillars of the internet's security architecture. RSA encryption leverages the mathematical asymmetry between prime multiplication and integer factorization to establish trust over untrusted networks. While quantum computers (via Shor's Algorithm) threaten to solve the integer factorization problem efficiently, in the classical computing realm, the fortress built upon large primes remains mathematically profound and practically unyielding.</p>
      </article>
      <AdPlaceholder variant="banner" className="mt-12" />
    </div>
  );
}
