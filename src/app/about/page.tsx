export default function AboutPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-12 font-sans">
      <section className="text-center mb-16 bg-gradient-to-r from-blue-300 via-blue-200 to-blue-400 text-gray-800 shadow-md rounded-xl p-10">
        <h2 className="text-5xl font-extrabold mb-6">🌟 Our Mission</h2>
        <p className="text-lg max-w-3xl mx-auto leading-relaxed">
          At CryptoShield, we are dedicated to providing precision cryptographic tools and information theory analysis. 
          Our platform simplifies complex security challenges through mathematical entropy evaluation and educational resources.
        </p>
      </section>

      <section className="mb-16 bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 text-gray-800 shadow-md rounded-xl p-10">
        <h2 className="text-4xl font-bold mb-6">🔬 Technical Excellence</h2>
        <p className="text-lg leading-relaxed mb-4">
          Our solutions are built on rigorous mathematical foundations and information theory standards. 
          From Shannon entropy analysis to brute force resilience testing, we deliver data-driven security insights.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        <div className="bg-blue-100 shadow-md rounded-xl p-6 border-t-4 border-blue-300">
          <h3 className="text-2xl font-bold text-blue-800 mb-3">🛡️ Cybersecurity</h3>
          <p className="text-blue-700 leading-relaxed">
            Advanced cryptographic analysis and security token evaluation tools designed for developers and security researchers.
          </p>
        </div>

        <div className="bg-blue-100 shadow-md rounded-xl p-6 border-t-4 border-blue-400">
          <h3 className="text-2xl font-bold text-blue-800 mb-3">🔢 Entropy Analysis</h3>
          <p className="text-blue-700 leading-relaxed">
            Precise calculation of Shannon entropy to quantify the randomness and strength of security tokens and passwords.
          </p>
        </div>

        <div className="bg-blue-100 shadow-md rounded-xl p-6 border-t-4 border-blue-500">
          <h3 className="text-2xl font-bold text-blue-800 mb-3">🔐 Encryption Standards</h3>
          <p className="text-blue-700 leading-relaxed">
            Educational resources on AES, RSA, ECC, and other modern cryptographic standards to help you stay secure.
          </p>
        </div>

        <div className="bg-blue-100 shadow-md rounded-xl p-6 border-t-4 border-blue-600">
          <h3 className="text-2xl font-bold text-blue-800 mb-3">📊 Data Integrity</h3>
          <p className="text-blue-700 leading-relaxed">
            Tools for verifying hash functions and digital signatures to ensure data remains untampered and authentic.
          </p>
        </div>
      </section>

      <section className="text-center mt-16 bg-gradient-to-r from-blue-200 via-blue-100 to-blue-300 text-gray-800 shadow-md rounded-xl p-10">
        <h2 className="text-4xl font-bold mb-6">Why Choose CryptoShield?</h2>
        <p className="text-lg leading-relaxed max-w-3xl mx-auto mb-4">
          We bridge the gap between complex cryptographic theory and practical security implementation. 
          Our tools are engineered for accuracy, transparency, and technical reliability in the field of cybersecurity.
        </p>
      </section>
    </main>
  );
}