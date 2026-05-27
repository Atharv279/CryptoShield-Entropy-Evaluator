import { AdPlaceholder } from "@/components/ad-placeholder";

export default function ArticlePage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <AdPlaceholder variant="leaderboard" />
      <article className="mt-8">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-8">Block Cipher Modes of Operation (CBC, GCM, CTR)</h1>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Symmetric block ciphers like the Advanced Encryption Standard (AES) are deterministic algorithms that encrypt data in fixed-size blocks (e.g., 16 bytes for AES). However, most real-world messages—files, network streams, passwords—are rarely exactly 16 bytes long. To securely encrypt arbitrary lengths of data, a block cipher must be implemented using a <strong>Mode of Operation</strong>. This article provides a technical analysis of the most critical block cipher modes: ECB, CBC, CTR, and the modern standard, GCM.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">1. The Naive Approach: Electronic Codebook (ECB) Mode</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The simplest way to encrypt a large message is to divide the plaintext into 16-byte blocks ($P_1, P_2, \dots, P_n$) and encrypt each block independently using the same key $K$.</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ C_i = E_K(P_i) $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6"><strong>The Fatal Flaw of ECB:</strong> Because $E_K$ is deterministic, identical plaintext blocks always produce identical ciphertext blocks. If an image is encrypted with ECB, areas of uniform color (identical plaintext blocks) will result in identical ciphertext blocks. An attacker viewing the ciphertext can literally see the outline of the original image. <strong>ECB does not provide Semantic Security (IND-CPA)</strong> and should never be used for encrypting data longer than one block.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">2. Cipher Block Chaining (CBC) Mode</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">To solve the determinism of ECB, Cipher Block Chaining (CBC) introduces a feedback mechanism. Each plaintext block is XORed with the previous ciphertext block *before* being encrypted.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.1 Encryption in CBC</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">To encrypt the first block, an <strong>Initialization Vector (IV)</strong> is used. The IV must be unpredictable (random) but does not need to be secret; it is sent alongside the ciphertext.</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ C_1 = E_K(P_1 \oplus IV) $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">For all subsequent blocks:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ C_i = E_K(P_i \oplus C_{"{"}i-1{"}"}) $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Because of the XOR operation, even if $P_1 = P_2$, $C_1$ will almost certainly not equal $C_2$, successfully hiding data patterns.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.2 Decryption in CBC</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Decryption reverses the process. The block cipher decrypts the ciphertext, and the result is XORed with the previous ciphertext block to reveal the plaintext.</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ P_i = D_K(C_i) \oplus C_{"{"}i-1{"}"} $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">For the first block, $P_1 = D_K(C_1) \oplus IV$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6"><strong>Limitations of CBC:</strong></p>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>Padding Required:</strong> Because CBC encrypts in strict 16-byte blocks, the final plaintext block must be padded if it isn't exactly 16 bytes. Improper handling of this padding (e.g., PKCS#7) makes CBC highly vulnerable to <strong>Padding Oracle Attacks</strong>, where an attacker can decipher the entire message by repeatedly sending modified ciphertexts and observing whether the server rejects the padding.</li>
          <li><strong>Sequential Encryption:</strong> $C_i$ depends on $C_{"{"}i-1{"}"}$. Therefore, CBC encryption cannot be parallelized. (Decryption, however, can be parallelized since the required $C_{"{"}i-1{"}"}$ is already known).</li>
        </ol>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">3. Counter (CTR) Mode</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Counter (CTR) mode turns a block cipher into a <strong>stream cipher</strong>. Instead of encrypting the plaintext directly, the cipher encrypts a monotonically incrementing counter to generate a pseudo-random keystream. This keystream is then XORed with the plaintext.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.1 Encryption and Decryption in CTR</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">A Nonce (Number Used Once) is concatenated with a counter to form a 16-byte input block.</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ \text{"{"}Keystream block{"}"}_i = E_K(\text{"{"}Nonce{"}"} \parallel \text{"{"}Counter{"}"}_i) $$</div>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ C_i = P_i \oplus \text{"{"}Keystream block{"}"}_i $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Decryption is exactly the same as encryption (a property of stream ciphers). The receiver generates the same keystream and XORs it with the ciphertext.</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ P_i = C_i \oplus E_K(\text{"{"}Nonce{"}"} \parallel \text{"{"}Counter{"}"}_i) $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6"><strong>Advantages of CTR:</strong></p>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>No Padding:</strong> Because it operates as a stream cipher, CTR can encrypt messages of any length without padding, eliminating padding oracle attacks.</li>
          <li><strong>Parallelizable:</strong> Both encryption and decryption can be highly parallelized, as block $i$ does not depend on block $i-1$.</li>
        </ol>
        <p className="leading-7 [&:not(:first-child)]:mt-6"><strong>The Fatal Flaw of CTR (and CBC): Lack of Integrity</strong></p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Both CBC and CTR only provide confidentiality; they do not provide <strong>integrity</strong> or <strong>authentication</strong>. An active adversary can perform <strong>Bit-Flipping Attacks</strong>. In CTR, flipping a bit in the ciphertext perfectly flips the corresponding bit in the plaintext upon decryption. If the adversary knows the structure of the data, they can maliciously alter the message (e.g., changing "Amount=100" to "Amount=999") without the receiver knowing the data was tampered with.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">4. Authenticated Encryption with Associated Data (AEAD): GCM</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">To solve the bit-flipping vulnerability, modern cryptography mandates Authenticated Encryption, which simultaneously guarantees confidentiality and data integrity/authenticity. The dominant standard is <strong>Galois/Counter Mode (GCM)</strong>.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">4.1 How GCM Works</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">GCM combines the fast, parallelizable confidentiality of <strong>CTR mode</strong> with a highly efficient authentication mechanism over a <strong>Galois Field ($GF(2^{"{"}128{"}"})$)</strong>.</p>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>Confidentiality (CTR):</strong> The plaintext is encrypted using standard CTR mode with an AES key, producing the ciphertext.</li>
          <li><strong>Authentication (GHASH):</strong> As the ciphertext blocks are produced, they are fed into a universal hash function called GHASH. GHASH multiplies the blocks in $GF(2^{"{"}128{"}"})$ using an authentication key $H$ (derived from the main AES key: $H = E_K(0)$).</li>
          <li><strong>The Tag:</strong> The final output of the GHASH function is encrypted and appended to the ciphertext as an <strong>Authentication Tag</strong> (usually 16 bytes).</li>
        </ol>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">4.2 Associated Data (AD)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">GCM also allows for Associated Data (the "AD" in AEAD). This is unencrypted data (like IP headers or TLS metadata) that is not kept confidential but must be authenticated. The AD is fed into the GHASH function along with the ciphertext. If the AD is altered in transit, the final authentication tag will not match.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">4.3 Decryption and Verification</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The receiver uses CTR mode to decrypt the ciphertext, whilst simultaneously calculating their own GHASH tag over the received ciphertext and AD. Before releasing the plaintext to the application, the receiver compares their computed tag with the received tag. If they do not match exactly, the entire message is discarded as mathematically compromised.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">5. Conclusion</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The choice of block cipher mode is just as critical as the cipher itself. While ECB is fundamentally broken for general use, and CBC suffers from performance and padding oracle vulnerabilities, CTR mode offers performance but lacks integrity. Today, <strong>AES-GCM (AEAD)</strong> is the undisputed champion, combining the parallelized speed of Counter mode with the robust, mathematically sound authentication of Galois field hashing, ensuring data is both unreadable to eavesdroppers and tamper-proof against active adversaries.</p>
      </article>
      <AdPlaceholder variant="banner" className="mt-12" />
    </div>
  );
}
