import { AdPlaceholder } from "@/components/ad-placeholder";

export default function ArticlePage() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <AdPlaceholder variant="leaderboard" />
      <article className="mt-8">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-8">Public Key Infrastructure (PKI) Architecture</h1>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Asymmetric cryptography (public-key cryptography) elegantly solves the problem of secure key exchange. Anyone can distribute their public key, and senders can use it to encrypt messages that only the private key holder can read. However, a profound vulnerability remains: <strong>Trust and Authentication</strong>. If Alice receives a public key claiming to be from her bank, how can she mathematically prove it actually belongs to the bank and not to a Man-in-the-Middle (Mallory)?</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">To establish absolute trust over decentralized networks, modern security relies on a hierarchical framework known as <strong>Public Key Infrastructure (PKI)</strong>. This article explores the architecture of PKI, digital certificates, and the cryptographic chain of trust.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">1. The Core Components of PKI</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">PKI is not a single algorithm, but a comprehensive framework of policies, hardware, software, and cryptographic standards designed to manage the creation, distribution, and revocation of digital identities.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">1.1 Digital Certificates (X.509)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The foundational unit of a PKI is the Digital Certificate, standardized universally by the <strong>X.509</strong> format. A certificate is essentially an electronic passport. It securely binds a cryptographic public key to a specific entity (a person, an organization, or a domain name).</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">An X.509 certificate contains:</p>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li><strong>Subject:</strong> The identity of the entity (e.g., `www.example.com`).</li>
          <li><strong>Public Key:</strong> The public key belonging to the subject.</li>
          <li><strong>Issuer:</strong> The entity that verified the subject and issued the certificate.</li>
          <li><strong>Validity Period:</strong> Not Before and Not After dates.</li>
          <li><strong>Digital Signature:</strong> A cryptographic hash of the entire certificate, encrypted (signed) with the <strong>Issuer's private key</strong>.</li>
        </ul>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">1.2 Certificate Authorities (CA)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">A Certificate Authority is a highly trusted, secure organization responsible for verifying the identities of entities and issuing digital certificates. When a bank wants a certificate for its website, it generates a keypair and sends the public key (along with proof of domain ownership) to a CA in a format called a Certificate Signing Request (CSR).</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Once the CA verifies the bank's identity, it creates the X.509 certificate and signs it using the CA's own private key.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">2. The Chain of Trust</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">PKI operates on a hierarchical model to scale trust globally. The typical architecture involves a three-tier hierarchy: Root CAs, Intermediate CAs, and End-Entity Certificates.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.1 The Root CA (The Trust Anchor)</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">At the pinnacle of the hierarchy is the Root CA. The Root CA certificate is self-signed—its Subject and Issuer are the same, and it is signed by its own private key.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Because a self-signed certificate cannot be mathematically verified by a higher authority, trust in Root CAs is established out-of-band. Operating systems (Windows, macOS) and web browsers (Chrome, Firefox) come pre-installed with a highly vetted "Trust Store" containing the public keys of major Root CAs (like DigiCert, Let's Encrypt, IdenTrust). If a Root CA is in your OS Trust Store, your computer implicitly trusts any certificate it signs.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.2 Intermediate CAs</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Root CA private keys are the most sensitive cryptographic material on earth. If compromised, the attacker can forge certificates for any website. Therefore, Root CAs are kept offline in secure, air-gapped vaults.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">To issue certificates daily, the offline Root CA signs certificates for <strong>Intermediate CAs</strong>. These Intermediate CAs are online and handle the actual workload of validating users and issuing certificates.</p>
        <h3 className="text-2xl font-semibold tracking-tight mt-8 mb-3">2.3 Verifying the Chain</h3>
        <p className="leading-7 [&:not(:first-child)]:mt-6">When a browser connects to `www.example.com` via HTTPS, the server sends down its certificate, along with the certificate of the Intermediate CA that signed it.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">The browser verifies the chain mathematically:</p>
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2">
          <li><strong>End-Entity check:</strong> The browser uses the public key found in the *Intermediate CA's certificate* to verify the digital signature on the *End-Entity certificate* (`www.example.com`). This proves the Intermediate CA issued the website's cert.</li>
          <li><strong>Intermediate check:</strong> The browser uses the public key found in the *Root CA's certificate* (which is securely stored in the OS Trust Store) to verify the signature on the *Intermediate CA's certificate*.</li>
          <li><strong>Validation:</strong> Because the browser intrinsically trusts the Root CA, and the cryptography proves the Root CA trusted the Intermediate, and the Intermediate trusted the website, the browser establishes a secure, authenticated connection.</li>
        </ol>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">3. Revocation: CRLs and OCSP</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Certificates are issued with a validity period (e.g., 398 days). However, a certificate might need to be invalidated before it expires—for instance, if the server's private key is stolen, or the business shuts down.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">PKI provides mechanisms for revocation:</p>
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
          <li><strong>Certificate Revocation List (CRL):</strong> The CA periodically publishes a large, digitally signed list of all revoked certificate serial numbers. Clients must download this list, which can be slow and consume significant bandwidth.</li>
          <li><strong>Online Certificate Status Protocol (OCSP):</strong> A more efficient mechanism where the client sends a real-time query to the CA's OCSP responder asking for the status of a specific certificate. The responder replies with a signed "Good", "Revoked", or "Unknown" status. To preserve privacy and speed up connections, servers often use <strong>OCSP Stapling</strong>, where the web server queries the CA periodically and "staples" the signed, time-stamped OCSP response directly to the TLS handshake.</li>
        </ul>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">4. Certificate Transparency (CT)</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Historically, if an Intermediate CA went rogue or was hacked, it could quietly issue a fraudulent certificate for `google.com`, enabling devastating Man-in-the-Middle attacks.</p>
        <p className="leading-7 [&:not(:first-child)]:mt-6">To solve this, Google introduced <strong>Certificate Transparency (CT)</strong>. CT requires that all newly issued TLS certificates be logged into public, cryptographically verifiable, append-only logs (based on Merkle trees). Modern browsers require a cryptographic proof (SCT - Signed Certificate Timestamp) that a certificate has been logged in a CT log before they will accept it. This allows domain owners to monitor the logs in real-time and instantly detect if a CA mis-issues a certificate for their domain.</p>
        <h2 className="text-3xl font-semibold tracking-tight mt-10 mb-4 border-b pb-2">5. Conclusion</h2>
        <p className="leading-7 [&:not(:first-child)]:mt-6">Asymmetric math enables secure communication, but Public Key Infrastructure enables secure communities. By binding mathematical keys to legal identities through a strict hierarchy of cryptographic signatures, PKI prevents impersonation and facilitates global e-commerce. Despite the complexities of revocation and the immense responsibilities placed on Root CAs, the X.509 architecture and the verifiable chain of trust remain the uncompromising foundation of internet security.</p>
      </article>
      <AdPlaceholder variant="banner" className="mt-12" />
    </div>
  );
}
