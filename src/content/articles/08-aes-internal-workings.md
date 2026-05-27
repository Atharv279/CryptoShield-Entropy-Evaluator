# Advanced Encryption Standard (AES) Internal Workings

The Advanced Encryption Standard (AES) is the definitive symmetric encryption algorithm used worldwide, securing everything from top-secret government communications to Wi-Fi networks and encrypted hard drives. Standardized by NIST in 2001 after a rigorous competition (where the algorithm "Rijndael" emerged victorious), AES is revered for its security, performance in both hardware and software, and elegant mathematical structure. This article delves into the internal mechanics of AES, breaking down its matrix operations and cryptographic rounds.

## 1. High-Level Architecture

AES is a **Substitution-Permutation Network (SPN)**, not a Feistel network like its predecessor, DES. It operates on fixed-size blocks of 128 bits (16 bytes). 

The key size can be 128, 192, or 256 bits, which dictates the number of processing rounds the data undergoes:
*   **AES-128:** 10 rounds
*   **AES-192:** 12 rounds
*   **AES-256:** 14 rounds

### 1.1 The State Matrix

Internally, AES represents the 16-byte plaintext block as a $4 \times 4$ column-major matrix of bytes, known as the **State**. 
If the input bytes are $b_0, b_1, \dots, b_{15}$, the state matrix $S$ is initialized as:
$$
\begin{bmatrix}
b_0 & b_4 & b_8 & b_{12} \\
b_1 & b_5 & b_9 & b_{13} \\
b_2 & b_6 & b_{10} & b_{14} \\
b_3 & b_7 & b_{11} & b_{15}
\end{bmatrix}
$$
All operations in AES manipulate this state matrix.

## 2. Key Expansion

Before the rounds begin, the main symmetric key is expanded into a **Key Schedule**. AES requires a separate 128-bit (16-byte) Round Key for the initial addition and for each of the $N$ rounds. 
For AES-128 (10 rounds), the key schedule generates 11 round keys (176 bytes in total). The expansion uses a combination of byte substitution, rotation, and XOR with a round constant (Rcon) to ensure that the round keys are highly derived and resistant to related-key attacks.

## 3. The AES Round Structure

The encryption process begins with an initial key addition, followed by $N-1$ standard rounds, and concludes with a final modified round.

1.  **Initial Round:**
    *   AddRoundKey
2.  **Rounds $1$ to $N-1$:**
    *   SubBytes
    *   ShiftRows
    *   MixColumns
    *   AddRoundKey
3.  **Final Round (Round $N$):**
    *   SubBytes
    *   ShiftRows
    *   AddRoundKey (MixColumns is omitted)

Let's dissect each of these four fundamental transformations.

### 3.1 SubBytes (Confusion)

`SubBytes` provides the non-linearity (Confusion) in AES. It is a byte-by-byte substitution using a fixed lookup table called the **S-box** (Substitution Box).

Every byte $b$ in the state matrix is independently replaced by a new byte $b'$ from the S-box. Mathematically, the S-box computes the multiplicative inverse of the byte in the Galois Field $GF(2^8)$ (with the polynomial $x^8 + x^4 + x^3 + x + 1$), followed by an affine transformation.

This step is critical; it is the only non-linear operation in AES, thwarting differential and linear cryptanalysis by ensuring the relationship between plaintext and ciphertext is highly complex.

### 3.2 ShiftRows (Diffusion)

`ShiftRows` provides diffusion by scrambling the data horizontally across the state matrix. It cyclically shifts the bytes in each row of the matrix to the left.

*   Row 0: Not shifted.
*   Row 1: Shifted left by 1 byte.
*   Row 2: Shifted left by 2 bytes.
*   Row 3: Shifted left by 3 bytes.

$$
\text{Before: } \begin{bmatrix} s_{0,0} & s_{0,1} & s_{0,2} & s_{0,3} \\ s_{1,0} & s_{1,1} & s_{1,2} & s_{1,3} \\ s_{2,0} & s_{2,1} & s_{2,2} & s_{2,3} \\ s_{3,0} & s_{3,1} & s_{3,2} & s_{3,3} \end{bmatrix} \implies \text{After: } \begin{bmatrix} s_{0,0} & s_{0,1} & s_{0,2} & s_{0,3} \\ s_{1,1} & s_{1,2} & s_{1,3} & s_{1,0} \\ s_{2,2} & s_{2,3} & s_{2,0} & s_{2,1} \\ s_{3,3} & s_{3,0} & s_{3,1} & s_{3,2} \end{bmatrix}
$$
This ensures that the 4 bytes of one column are spread out to 4 different columns, guaranteeing that subsequent operations mix the bytes thoroughly.

### 3.3 MixColumns (Diffusion)

`MixColumns` provides the primary vertical diffusion. It operates on the state matrix column by column, treating each column as a four-term polynomial.

Each column is multiplied by a fixed $4 \times 4$ matrix in the Galois Field $GF(2^8)$. 
Let $c$ be a column $[s_0, s_1, s_2, s_3]^T$. The new column $c'$ is computed as:
$$
\begin{bmatrix} c'_0 \\ c'_1 \\ c'_2 \\ c'_3 \end{bmatrix} = \begin{bmatrix} 2 & 3 & 1 & 1 \\ 1 & 2 & 3 & 1 \\ 1 & 1 & 2 & 3 \\ 3 & 1 & 1 & 2 \end{bmatrix} \begin{bmatrix} s_0 \\ s_1 \\ s_2 \\ s_3 \end{bmatrix}
$$
Where multiplication and addition are performed in $GF(2^8)$. `MixColumns` guarantees massive the "Avalanche Effect": a change in a single input byte will affect all four output bytes of the column.

*(Note: MixColumns is omitted in the final round because it does not increase security if it is not followed by a non-linear operation (SubBytes), and its omission allows the encryption and decryption structures to remain more symmetrical).*

### 3.4 AddRoundKey (Key Mixing)

In `AddRoundKey`, the 16 bytes of the current state matrix are XORed with the 16 bytes of the corresponding Round Key derived from the Key Schedule.
$$ S'_{i,j} = S_{i,j} \oplus K_{i,j} $$
This step actually injects the secret key into the state. Because XOR is its own inverse, this step is easily reversible during decryption by simply XORing the same round key again.

## 4. Decryption

AES decryption is not identical to encryption. Because the algorithm is an SPN and not a Feistel network, decryption requires the inverse of all operations applied in reverse order.
The decryption rounds use:
*   `InvShiftRows` (shifting right instead of left)
*   `InvSubBytes` (using the inverse S-box)
*   `AddRoundKey` (XOR remains the same, but round keys are applied in reverse order $N$ down to $0$)
*   `InvMixColumns` (multiplying by the inverse matrix in $GF(2^8)$)

## 5. Conclusion

The brilliance of AES lies in its simplicity and deep mathematical foundation in finite field arithmetic. Through repeated cycles of confusion (`SubBytes`) and diffusion (`ShiftRows`, `MixColumns`), combined with strict key injection (`AddRoundKey`), AES systematically obliterates any statistical correlation between the plaintext and the ciphertext. Decades after its standardization, despite massive advances in cryptanalysis, AES remains theoretically unbroken and practically invulnerable, cementing its status as the gold standard of symmetric encryption.
