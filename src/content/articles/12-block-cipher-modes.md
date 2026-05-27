# Block Cipher Modes of Operation (CBC, GCM, CTR)

Symmetric block ciphers like the Advanced Encryption Standard (AES) are deterministic algorithms that encrypt data in fixed-size blocks (e.g., 16 bytes for AES). However, most real-world messages—files, network streams, passwords—are rarely exactly 16 bytes long. To securely encrypt arbitrary lengths of data, a block cipher must be implemented using a **Mode of Operation**. This article provides a technical analysis of the most critical block cipher modes: ECB, CBC, CTR, and the modern standard, GCM.

## 1. The Naive Approach: Electronic Codebook (ECB) Mode

The simplest way to encrypt a large message is to divide the plaintext into 16-byte blocks ($P_1, P_2, \dots, P_n$) and encrypt each block independently using the same key $K$.
$$ C_i = E_K(P_i) $$

**The Fatal Flaw of ECB:** Because $E_K$ is deterministic, identical plaintext blocks always produce identical ciphertext blocks. If an image is encrypted with ECB, areas of uniform color (identical plaintext blocks) will result in identical ciphertext blocks. An attacker viewing the ciphertext can literally see the outline of the original image. **ECB does not provide Semantic Security (IND-CPA)** and should never be used for encrypting data longer than one block.

## 2. Cipher Block Chaining (CBC) Mode

To solve the determinism of ECB, Cipher Block Chaining (CBC) introduces a feedback mechanism. Each plaintext block is XORed with the previous ciphertext block *before* being encrypted.

### 2.1 Encryption in CBC
To encrypt the first block, an **Initialization Vector (IV)** is used. The IV must be unpredictable (random) but does not need to be secret; it is sent alongside the ciphertext.
$$ C_1 = E_K(P_1 \oplus IV) $$
For all subsequent blocks:
$$ C_i = E_K(P_i \oplus C_{i-1}) $$

Because of the XOR operation, even if $P_1 = P_2$, $C_1$ will almost certainly not equal $C_2$, successfully hiding data patterns.

### 2.2 Decryption in CBC
Decryption reverses the process. The block cipher decrypts the ciphertext, and the result is XORed with the previous ciphertext block to reveal the plaintext.
$$ P_i = D_K(C_i) \oplus C_{i-1} $$
For the first block, $P_1 = D_K(C_1) \oplus IV$.

**Limitations of CBC:**
1.  **Padding Required:** Because CBC encrypts in strict 16-byte blocks, the final plaintext block must be padded if it isn't exactly 16 bytes. Improper handling of this padding (e.g., PKCS#7) makes CBC highly vulnerable to **Padding Oracle Attacks**, where an attacker can decipher the entire message by repeatedly sending modified ciphertexts and observing whether the server rejects the padding.
2.  **Sequential Encryption:** $C_i$ depends on $C_{i-1}$. Therefore, CBC encryption cannot be parallelized. (Decryption, however, can be parallelized since the required $C_{i-1}$ is already known).

## 3. Counter (CTR) Mode

Counter (CTR) mode turns a block cipher into a **stream cipher**. Instead of encrypting the plaintext directly, the cipher encrypts a monotonically incrementing counter to generate a pseudo-random keystream. This keystream is then XORed with the plaintext.

### 3.1 Encryption and Decryption in CTR
A Nonce (Number Used Once) is concatenated with a counter to form a 16-byte input block.
$$ \text{Keystream block}_i = E_K(\text{Nonce} \parallel \text{Counter}_i) $$
$$ C_i = P_i \oplus \text{Keystream block}_i $$

Decryption is exactly the same as encryption (a property of stream ciphers). The receiver generates the same keystream and XORs it with the ciphertext.
$$ P_i = C_i \oplus E_K(\text{Nonce} \parallel \text{Counter}_i) $$

**Advantages of CTR:**
1.  **No Padding:** Because it operates as a stream cipher, CTR can encrypt messages of any length without padding, eliminating padding oracle attacks.
2.  **Parallelizable:** Both encryption and decryption can be highly parallelized, as block $i$ does not depend on block $i-1$.

**The Fatal Flaw of CTR (and CBC): Lack of Integrity**
Both CBC and CTR only provide confidentiality; they do not provide **integrity** or **authentication**. An active adversary can perform **Bit-Flipping Attacks**. In CTR, flipping a bit in the ciphertext perfectly flips the corresponding bit in the plaintext upon decryption. If the adversary knows the structure of the data, they can maliciously alter the message (e.g., changing "Amount=100" to "Amount=999") without the receiver knowing the data was tampered with.

## 4. Authenticated Encryption with Associated Data (AEAD): GCM

To solve the bit-flipping vulnerability, modern cryptography mandates Authenticated Encryption, which simultaneously guarantees confidentiality and data integrity/authenticity. The dominant standard is **Galois/Counter Mode (GCM)**.

### 4.1 How GCM Works
GCM combines the fast, parallelizable confidentiality of **CTR mode** with a highly efficient authentication mechanism over a **Galois Field ($GF(2^{128})$)**.

1.  **Confidentiality (CTR):** The plaintext is encrypted using standard CTR mode with an AES key, producing the ciphertext.
2.  **Authentication (GHASH):** As the ciphertext blocks are produced, they are fed into a universal hash function called GHASH. GHASH multiplies the blocks in $GF(2^{128})$ using an authentication key $H$ (derived from the main AES key: $H = E_K(0)$).
3.  **The Tag:** The final output of the GHASH function is encrypted and appended to the ciphertext as an **Authentication Tag** (usually 16 bytes).

### 4.2 Associated Data (AD)
GCM also allows for Associated Data (the "AD" in AEAD). This is unencrypted data (like IP headers or TLS metadata) that is not kept confidential but must be authenticated. The AD is fed into the GHASH function along with the ciphertext. If the AD is altered in transit, the final authentication tag will not match.

### 4.3 Decryption and Verification
The receiver uses CTR mode to decrypt the ciphertext, whilst simultaneously calculating their own GHASH tag over the received ciphertext and AD. Before releasing the plaintext to the application, the receiver compares their computed tag with the received tag. If they do not match exactly, the entire message is discarded as mathematically compromised.

## 5. Conclusion

The choice of block cipher mode is just as critical as the cipher itself. While ECB is fundamentally broken for general use, and CBC suffers from performance and padding oracle vulnerabilities, CTR mode offers performance but lacks integrity. Today, **AES-GCM (AEAD)** is the undisputed champion, combining the parallelized speed of Counter mode with the robust, mathematically sound authentication of Galois field hashing, ensuring data is both unreadable to eavesdroppers and tamper-proof against active adversaries.
