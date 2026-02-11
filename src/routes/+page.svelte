<script>
    import { base } from '$app/paths';
    import { fade, fly } from 'svelte/transition';
</script>

<svelte:head>
    <title>AES-256 Encryptor & Decrypter — Client-Side, Private, Free</title>
    <meta name="description" content="Encrypt and decrypt text securely in your browser using AES-256-GCM and PBKDF2. No server, no tracking, no data collection. 100% client-side privacy." />
    <meta name="robots" content="index, follow" />
    <meta name="keywords" content="AES-256, encrypt text, decrypt text, client-side encryption, Web Crypto API, PBKDF2, GCM, privacy tool, offline encryption" />
    
    <meta property="og:title" content="AES-256 Encryptor & Decrypter — 100% Client-Side" />
    <meta property="og:description" content="Securely encrypt and decrypt text in your browser. No accounts, no servers, no data leaves your device. Open-source and free." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="{base}/" />
    <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" /> <!-- optional: add a 1200×630 image -->
    <meta property="og:site_name" content="AES-256 Encryptor" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="AES-256 Encryptor & Decrypter — Client-Side Privacy" />
    <meta name="twitter:description" content="Encrypt/decrypt text securely without ever sending data online. Pure browser cryptography." />
    <meta name="twitter:image" content="{base}/AxelLab-Logo1.jpg" />
</svelte:head>

<div class="row justify-content-center">
    <div class="col-lg-10 text-center py-5 glass-panel mb-5 mt-4" in:fly={{ y: 30, duration: 1000 }}>
        <h1 class="display-3 fw-bold mb-4">AES-256 Encryptor</h1>
        <p class="lead mb-5 opacity-75">
            A simple, secure, and fast client-side encryption tool.<br />
            Your data never leaves your browser.
        </p>

        <div class="d-grid gap-3 d-md-flex justify-content-md-center">
            <a href="{base}/encrypt" class="btn btn-dark btn-lg btn-bubbly px-5 py-3">
                Encrypt Text <i class="bi bi-shield-lock ms-2"></i>
            </a>
            <a href="{base}/decrypt" class="btn btn-outline-dark btn-lg btn-bubbly px-5 py-3">
                Decrypt Text <i class="bi bi-unlock ms-2"></i>
            </a>
        </div>
        
        <div class="mt-5 small text-uppercase ls-wide opacity-50 fw-bold">
            AES-256-GCM • PBKDF2 • Open Source
        </div>
    </div>

<section id="about" class="col-lg-10 py-5" in:fade={{ delay: 400 }}>
    <div class="glass-panel p-5">
        <h2 class="fw-bold mb-4"><i class="bi bi-info-circle me-2"></i> About This Tool</h2>
        
        <p class="lead mb-4">The AES-256 Encryptor/Decrypter is a simple, open-source, completely client-side web utility created for one purpose: letting you encrypt and decrypt text securely without ever sending your data anywhere. Built with modern browser cryptography and deployed as a static site, it guarantees that your plaintext, passphrase, and resulting ciphertext never leave your device.</p>

        <p>At the heart of the tool lies <strong>AES-256 in Galois/Counter Mode (GCM)</strong> — the same encryption standard trusted by governments, banks, and security professionals worldwide. AES-256 uses a 256-bit key, offering an astronomical number of possible combinations that renders brute-force attacks infeasible even with future quantum advances in classical computing. GCM mode goes further by providing built-in authentication: every encrypted message includes a cryptographic tag that verifies integrity. If even one bit is altered — accidentally during copy-paste or maliciously — decryption fails immediately with a clear error message.</p>

        <p>To turn your chosen passphrase into a secure 256-bit key, the tool uses <strong>PBKDF2</strong> (Password-Based Key Derivation Function 2) with SHA-256 hashing, 100,000 iterations, and a fresh 16-byte random salt generated for every encryption. This combination slows down offline password-guessing attacks dramatically while ensuring that identical passphrases produce different keys when salts differ. A unique 12-byte random initialization vector (IV) is also created each time, preventing any pattern analysis across multiple encryptions of similar content.</p>

        <p>Everything runs through the <strong>Web Crypto API</strong>, a carefully audited, native browser interface available in Chrome, Firefox, Edge, and Safari. No external libraries handle the cryptography — only browser-native code — which means no supply-chain risks from third-party packages. The maximum input size of 1,000,000 characters accommodates long documents, journal entries, email drafts, or configuration files while still completing operations in seconds on modern hardware.</p>

        <p>Because the site is fully static (hosted on GitHub Pages with no backend, database, or server-side logic), there is literally nowhere for your data to be sent. No analytics scripts, no tracking pixels, no cookies, no localStorage persistence beyond the current tab session. When you close or refresh the page, all memory is released. This architecture makes the tool suitable for highly sensitive use cases where trust in remote services is unacceptable.</p>

        <p class="mt-4 fw-semibold">Our mission is straightforward: give individuals powerful, standards-compliant encryption without asking for trust, accounts, or internet connectivity beyond the initial page load. The source code is open on GitHub so anyone can audit, fork, or self-host it. Privacy is not a feature here — it is the entire design.</p>

        <p class="text-muted mt-4 small">Last updated: February 2026</p>
    </div>
</section>
<section id="how-to-use" class="col-lg-10 py-5">
    <div class="glass-panel p-5">
        <h2 class="fw-bold mb-5 text-center">How to Use the AES-256 Encryptor</h2>

        <div class="row g-4 justify-content-center">
            <div class="col-md-4" in:fly={{ y: 20, delay: 200 }}>
                <div class="p-4 border border-secondary border-opacity-25 rounded-4 text-center h-100 shadow-sm">
                    <div class="fs-1 mb-3 text-primary"><i class="bi bi-pencil-square"></i></div>
                    <h5 class="fw-semibold">1. Enter Your Text</h5>
                    <p class="small opacity-75 mb-0">Paste or type the sensitive content you want to protect into the large textarea on the Encrypt page. The tool accepts up to 1,000,000 characters — enough for long documents, notes, or email drafts. Special characters, Unicode, and multiple languages are fully supported via UTF-8 encoding.</p>
                </div>
            </div>

            <div class="col-md-4" in:fly={{ y: 20, delay: 400 }}>
                <div class="p-4 border border-secondary border-opacity-25 rounded-4 text-center h-100 shadow-sm">
                    <div class="fs-1 mb-3 text-primary"><i class="bi bi-key"></i></div>
                    <h5 class="fw-semibold">2. Choose a Strong Passphrase</h5>
                    <p class="small opacity-75 mb-0">Enter a passphrase of at least 8 characters (longer is much better). This is the only secret you provide. The tool derives a 256-bit AES key from it using PBKDF2 with a random salt and 100,000 iterations. Never reuse passphrases across different messages. A password manager is highly recommended for generating and storing long, unique phrases.</p>
                </div>
            </div>

            <div class="col-md-4" in:fly={{ y: 20, delay: 600 }}>
                <div class="p-4 border border-secondary border-opacity-25 rounded-4 text-center h-100 shadow-sm">
                    <div class="fs-1 mb-3 text-primary"><i class="bi bi-lock"></i></div>
                    <h5 class="fw-semibold">3. Encrypt & Copy</h5>
                    <p class="small opacity-75 mb-0">Click "Encrypt Now". Within seconds you receive a single base64 string containing the salt, IV, ciphertext, and GCM authentication tag. Copy this string and store it securely (text file, encrypted drive, etc.). The original text is automatically cleared from the input field for safety.</p>
                </div>
            </div>

            <div class="col-md-4" in:fly={{ y: 20, delay: 800 }}>
                <div class="p-4 border border-secondary border-opacity-25 rounded-4 text-center h-100 shadow-sm">
                    <div class="fs-1 mb-3 text-primary"><i class="bi bi-unlock"></i></div>
                    <h5 class="fw-semibold">4. Decrypt Later</h5>
                    <p class="small opacity-75 mb-0">On the Decrypt page, paste the exact base64 ciphertext and the same passphrase. Click "Decrypt Now". If everything matches, you see your original text. If the passphrase is wrong, ciphertext is corrupted, or data was tampered with, you receive an immediate authentication failure message — no partial or incorrect output is ever shown.</p>
                </div>
            </div>

            <div class="col-12 mt-5 text-center">
                <p class="lead-sm fw-medium opacity-75">
                    <strong>Key rule:</strong> Keep the passphrase secret and separate from the ciphertext. Never send them together over the same channel. Test decryption immediately after encryption to confirm success before relying on the protected data.
                </p>
            </div>
        </div>
    </div>
</section>
<section id="faq" class="col-lg-10 py-5">
    <div class="glass-panel p-5">
        <h2 class="fw-bold mb-4 text-center">Frequently Asked Questions</h2>

        <div class="accordion accordion-flush" id="faqAccordion">
            <div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-10">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed bg-transparent fw-bold py-4" type="button" data-bs-toggle="collapse" data-bs-target="#f1">
                        Is my data sent to any server?
                    </button>
                </h2>
                <div id="f1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div class="accordion-body opacity-75">
                        No. Every operation — key derivation, encryption, decryption — happens exclusively in your browser using the Web Crypto API. There is no backend, no database, no logging, and no data transmission. The site is purely static HTML, CSS, and JavaScript hosted on GitHub Pages.
                    </div>
                </div>
            </div>

            <div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-10">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed bg-transparent fw-bold py-4" type="button" data-bs-toggle="collapse" data-bs-target="#f2">
                        What happens if I lose or forget my passphrase?
                    </button>
                </h2>
                <div id="f2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div class="accordion-body opacity-75">
                        Nothing can recover the data. AES-256-GCM with proper key derivation is designed to be unbreakable without the exact passphrase. There is no "forgot password" mechanism because we never store or have access to your key material. Choose and store passphrases securely (password manager, physical safe backup, etc.).
                    </div>
                </div>
            </div>

            <div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-10">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed bg-transparent fw-bold py-4" type="button" data-bs-toggle="collapse" data-bs-target="#f3">
                        How secure is AES-256-GCM really?
                    </button>
                </h2>
                <div id="f3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div class="accordion-body opacity-75">
                        Extremely secure when used correctly. AES-256 is a NIST-standard symmetric cipher with no known practical attacks against properly implemented 256-bit keys. GCM mode adds authenticated encryption, protecting against both eavesdropping and tampering. Security ultimately depends on passphrase strength — a long, random passphrase (20+ characters or 5–6 word diceware) makes brute-force infeasible for decades or centuries.
                    </div>
                </div>
            </div>

            <div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-10">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed bg-transparent fw-bold py-4" type="button" data-bs-toggle="collapse" data-bs-target="#f4">
                        Why does decryption sometimes fail with “wrong passphrase” even when I think it’s correct?
                    </button>
                </h2>
                <div id="f4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div class="accordion-body opacity-75">
                        Most common causes: typo/case sensitivity in passphrase, extra spaces, clipboard corruption, truncated ciphertext during copy-paste, or using a different browser/device that handles Web Crypto slightly differently (very rare). Always test decryption right after encryption and double-check the full base64 string.
                    </div>
                </div>
            </div>

            <div class="accordion-item bg-transparent border-bottom border-secondary border-opacity-10">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed bg-transparent fw-bold py-4" type="button" data-bs-toggle="collapse" data-bs-target="#f5">
                        Can I use this tool offline?
                    </button>
                </h2>
                <div id="f5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div class="accordion-body opacity-75">
                        Yes — after the first load, the site works offline (service worker/cache permitting). All crypto logic is self-contained. For maximum security, download the source and run it locally or self-host.
                    </div>
                </div>
            </div>

            <div class="accordion-item bg-transparent">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed bg-transparent fw-bold py-4" type="button" data-bs-toggle="collapse" data-bs-target="#f6">
                        Is the source code open and auditable?
                    </button>
                </h2>
                <div id="f6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div class="accordion-body opacity-75">
                        Yes — the entire project is open-source on GitHub under MIT license. You can review, fork, modify, or self-host the code yourself. No obfuscation or closed components are used.
                    </div>
                </div>
            </div>
        </div>
    </div>
</section></div>

<style>
    :global(.accordion-button:after) {
        filter: invert(0.5); /* Makes arrow visible in both modes */
    }
</style>