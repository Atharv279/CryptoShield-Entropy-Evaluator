import { AdPlaceholder } from "@/components/ad-placeholder";

export default function ArticlePage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <AdPlaceholder variant="leaderboard" />
      <article className="mt-8">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-8">Advanced Encryption Standard (AES) Internal Workings</h1>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The Advanced Encryption Standard (AES) is the definitive symmetric encryption algorithm used worldwide, securing everything from top-secret government communications to Wi-Fi networks and encrypted hard drives. Standardized by NIST in 2001 after a rigorous competition (where the algorithm "Rijndael" emerged victorious), AES is revered for its security, performance in both hardware and software, and elegant mathematical structure. This article delves into the internal mechanics of AES, breaking down its matrix operations and cryptographic rounds.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">1. High-Level Architecture</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">AES is a <strong>Substitution-Permutation Network (SPN)</strong>, not a Feistel network like its predecessor, DES. It operates on fixed-size blocks of 128 bits (16 bytes).</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The key size can be 128, 192, or 256 bits, which dictates the number of processing rounds the data undergoes:</p>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li><strong>AES-128:</strong> 10 rounds</li>
          <li><strong>AES-192:</strong> 12 rounds</li>
          <li><strong>AES-256:</strong> 14 rounds</li>
        </ul>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">1.1 The State Matrix</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Internally, AES represents the 16-byte plaintext block as a $4 \times 4$ column-major matrix of bytes, known as the <strong>State</strong>.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">If the input bytes are $b_0, b_1, \dots, b_{"{"}15{"}"}$, the state matrix $S$ is initialized as:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">\begin{"{"}bmatrix{"}"}</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">b_0 & b_4 & b_8 & b_{"{"}12{"}"} \\</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">b_1 & b_5 & b_9 & b_{"{"}13{"}"} \\</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">b_2 & b_6 & b_{"{"}10{"}"} & b_{"{"}14{"}"} \\</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">b_3 & b_7 & b_{"{"}11{"}"} & b_{"{"}15{"}"}</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">\end{"{"}bmatrix{"}"}</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">All operations in AES manipulate this state matrix.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">2. Key Expansion</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Before the rounds begin, the main symmetric key is expanded into a <strong>Key Schedule</strong>. AES requires a separate 128-bit (16-byte) Round Key for the initial addition and for each of the $N$ rounds.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">For AES-128 (10 rounds), the key schedule generates 11 round keys (176 bytes in total). The expansion uses a combination of byte substitution, rotation, and XOR with a round constant (Rcon) to ensure that the round keys are highly derived and resistant to related-key attacks.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">3. The AES Round Structure</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The encryption process begins with an initial key addition, followed by $N-1$ standard rounds, and concludes with a final modified round.</p>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>Initial Round:</strong></li>
        </ol>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li>AddRoundKey</li>
        </ul>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>Rounds $1$ to $N-1$:</strong></li>
        </ol>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li>SubBytes</li>
          <li>ShiftRows</li>
          <li>MixColumns</li>
          <li>AddRoundKey</li>
        </ul>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>Final Round (Round $N$):</strong></li>
        </ol>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li>SubBytes</li>
          <li>ShiftRows</li>
          <li>AddRoundKey (MixColumns is omitted)</li>
        </ul>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Let's dissect each of these four fundamental transformations.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.1 SubBytes (Confusion)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">`SubBytes` provides the non-linearity (Confusion) in AES. It is a byte-by-byte substitution using a fixed lookup table called the <strong>S-box</strong> (Substitution Box).</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Every byte $b$ in the state matrix is independently replaced by a new byte $b'$ from the S-box. Mathematically, the S-box computes the multiplicative inverse of the byte in the Galois Field $GF(2^8)$ (with the polynomial $x^8 + x^4 + x^3 + x + 1$), followed by an affine transformation.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">This step is critical; it is the only non-linear operation in AES, thwarting differential and linear cryptanalysis by ensuring the relationship between plaintext and ciphertext is highly complex.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.2 ShiftRows (Diffusion)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">`ShiftRows` provides diffusion by scrambling the data horizontally across the state matrix. It cyclically shifts the bytes in each row of the matrix to the left.</p>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li>Row 0: Not shifted.</li>
          <li>Row 1: Shifted left by 1 byte.</li>
          <li>Row 2: Shifted left by 2 bytes.</li>
          <li>Row 3: Shifted left by 3 bytes.</li>
        </ul>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">\text{"{"}Before: {"}"} \begin{"{"}bmatrix{"}"} s_{"{"}0,0{"}"} & s_{"{"}0,1{"}"} & s_{"{"}0,2{"}"} & s_{"{"}0,3{"}"} \\ s_{"{"}1,0{"}"} & s_{"{"}1,1{"}"} & s_{"{"}1,2{"}"} & s_{"{"}1,3{"}"} \\ s_{"{"}2,0{"}"} & s_{"{"}2,1{"}"} & s_{"{"}2,2{"}"} & s_{"{"}2,3{"}"} \\ s_{"{"}3,0{"}"} & s_{"{"}3,1{"}"} & s_{"{"}3,2{"}"} & s_{"{"}3,3{"}"} \end{"{"}bmatrix{"}"} \implies \text{"{"}After: {"}"} \begin{"{"}bmatrix{"}"} s_{"{"}0,0{"}"} & s_{"{"}0,1{"}"} & s_{"{"}0,2{"}"} & s_{"{"}0,3{"}"} \\ s_{"{"}1,1{"}"} & s_{"{"}1,2{"}"} & s_{"{"}1,3{"}"} & s_{"{"}1,0{"}"} \\ s_{"{"}2,2{"}"} & s_{"{"}2,3{"}"} & s_{"{"}2,0{"}"} & s_{"{"}2,1{"}"} \\ s_{"{"}3,3{"}"} & s_{"{"}3,0{"}"} & s_{"{"}3,1{"}"} & s_{"{"}3,2{"}"} \end{"{"}bmatrix{"}"}</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">This ensures that the 4 bytes of one column are spread out to 4 different columns, guaranteeing that subsequent operations mix the bytes thoroughly.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.3 MixColumns (Diffusion)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">`MixColumns` provides the primary vertical diffusion. It operates on the state matrix column by column, treating each column as a four-term polynomial.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Each column is multiplied by a fixed $4 \times 4$ matrix in the Galois Field $GF(2^8)$.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Let $c$ be a column $[s_0, s_1, s_2, s_3]^T$. The new column $c'$ is computed as:</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">\begin{"{"}bmatrix{"}"} c'_0 \\ c'_1 \\ c'_2 \\ c'_3 \end{"{"}bmatrix{"}"} = \begin{"{"}bmatrix{"}"} 2 & 3 & 1 & 1 \\ 1 & 2 & 3 & 1 \\ 1 & 1 & 2 & 3 \\ 3 & 1 & 1 & 2 \end{"{"}bmatrix{"}"} \begin{"{"}bmatrix{"}"} s_0 \\ s_1 \\ s_2 \\ s_3 \end{"{"}bmatrix{"}"}</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Where multiplication and addition are performed in $GF(2^8)$. `MixColumns` guarantees massive the "Avalanche Effect": a change in a single input byte will affect all four output bytes of the column.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">*(Note: MixColumns is omitted in the final round because it does not increase security if it is not followed by a non-linear operation (SubBytes), and its omission allows the encryption and decryption structures to remain more symmetrical).*</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">3.4 AddRoundKey (Key Mixing)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">In `AddRoundKey`, the 16 bytes of the current state matrix are XORed with the 16 bytes of the corresponding Round Key derived from the Key Schedule.</p>
        <div className="bg-muted p-4 rounded-md my-6 overflow-x-auto font-mono text-sm">$$ S'_{"{"}i,j{"}"} = S_{"{"}i,j{"}"} \oplus K_{"{"}i,j{"}"} $$</div>
        <p className="leading-7 [&:not(:first-child)]:mt-6">This step actually injects the secret key into the state. Because XOR is its own inverse, this step is easily reversible during decryption by simply XORing the same round key again.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">4. Decryption</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">AES decryption is not identical to encryption. Because the algorithm is an SPN and not a Feistel network, decryption requires the inverse of all operations applied in reverse order.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The decryption rounds use:</p>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li>`InvShiftRows` (shifting right instead of left)</li>
          <li>`InvSubBytes` (using the inverse S-box)</li>
          <li>`AddRoundKey` (XOR remains the same, but round keys are applied in reverse order $N$ down to $0$)</li>
          <li>`InvMixColumns` (multiplying by the inverse matrix in $GF(2^8)$)</li>
        </ul>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">5. Conclusion</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The brilliance of AES lies in its simplicity and deep mathematical foundation in finite field arithmetic. Through repeated cycles of confusion (`SubBytes`) and diffusion (`ShiftRows`, `MixColumns`), combined with strict key injection (`AddRoundKey`), AES systematically obliterates any statistical correlation between the plaintext and the ciphertext. Decades after its standardization, despite massive advances in cryptanalysis, AES remains theoretically unbroken and practically invulnerable, cementing its status as the gold standard of symmetric encryption.</p>
      </article>
      <AdPlaceholder variant="banner" className="mt-12" />
    </div>
  );
}
