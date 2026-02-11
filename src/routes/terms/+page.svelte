<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Terms and Conditions | AES-256 Encryptor</title>
	<meta name="description" content="Terms of use for the client-side AES-256 Encryptor/Decrypter static web utility. No warranties, use at your own risk." />
	<meta property="og:title" content="Terms and Conditions | AES-256 Encryptor" />
	<meta property="og:description" content="Terms of use for the client-side AES-256 Encryptor/Decrypter static web utility. No warranties, use at your own risk." />
	<meta property="og:url" content="{base}/terms" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Terms and Conditions</p>
	</div>

	<article class="prose">
		<h1>Terms and Conditions</h1>

		<p class="post-meta">Effective Date: February 11, 2026</p>

		<h2>1. Acceptance of Terms</h2>
		<p>By accessing or using the <strong>AES-256 Encryptor/Decrypter</strong> (the "Service"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree, do not use the Service. These Terms govern your use of this static, client-side web utility hosted on GitHub Pages.</p>

		<h2>2. Description of Service</h2>
		<p>The Service is a <strong>free, open-source, browser-based tool</strong> that performs AES-256-GCM encryption and decryption locally using the Web Crypto API. No data is sent to any server. All processing — including passphrase-to-key derivation (PBKDF2), random salt/IV generation, and authenticated encryption — occurs <em>exclusively in your browser</em>.</p>

		<h2>3. No Data Collection</h2>
		<p>As stated in our Privacy Policy (incorporated by reference), we collect <strong>no personal information, usage data, plaintext, passphrases, or ciphertext</strong>. The Service is stateless and leaves no persistent traces after page close or refresh.</p>

		<h2>4. User Responsibilities</h2>
		<p>You are solely responsible for:</p>
		<ul>
			<li>Choosing and safeguarding a <strong>strong passphrase</strong></li>
			<li>Safely storing and transmitting ciphertext</li>
			<li>Transmitting passphrases through secure, separate channels</li>
			<li>Verifying decrypted output before relying on it</li>
			<li>Protecting your device and browser from malware or keyloggers</li>
		</ul>

		<h2>5. No Warranty / Disclaimer</h2>
		<p>The Service is provided <strong>"as is"</strong> and <strong>"as available"</strong> without warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, non-infringement, accuracy, reliability, or security. We do not guarantee that:</p>
		<ul>
			<li>The cryptographic operations will be error-free</li>
			<li>Your encrypted data cannot be compromised through weak passphrases or user error</li>
			<li>The tool will function on every browser or device</li>
		</ul>
		<p>Use of the Service is at your own risk. We are not liable for any loss, damage, or unauthorized access resulting from use or misuse.</p>

		<h2>6. Limitation of Liability</h2>
		<p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service, even if advised of the possibility of such damages. Our total liability shall not exceed <strong>zero dollars ($0)</strong>, as no fees are charged.</p>

		<h2>7. Intellectual Property</h2>
		<p>The Service’s source code is open-source under the MIT License (or equivalent — check repository). You may view, fork, or self-host the code. The name "AES-256 Encryptor" and associated branding remain our property. You may not use our branding to imply endorsement.</p>

		<h2>8. Termination</h2>
		<p>We reserve the right to modify, suspend, or discontinue the Service at any time without notice or liability.</p>

		<h2>9. Governing Law</h2>
		<p>These Terms are governed by the laws of Norway, without regard to conflict of law principles.</p>

		<h2>10. Changes to Terms</h2>
		<p>We may update these Terms. Continued use after changes constitutes acceptance. Check this page periodically.</p>

		<h2>11. Contact</h2>
		<p>Questions? Open an issue on the <a href="https://github.com/axelbase/aes-256" target="_blank" rel="noopener">GitHub repository</a>.</p>

		<p class="italic-note">This is a <strong>no-liability, no-warranty</strong> tool provided for convenience. Encrypt responsibly.</p>
	</article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    margin: 0 auto;
    padding-top: 2rem;
    padding-bottom: 4rem;
    background: var(--card-bg);
    border-radius: var(--radius-card, 0.75rem);
    box-shadow: var(--glass-shadow, 0 4px 20px rgba(0,0,0,0.08));
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }

  .breadcrumbs a {
    color: var(--accent-secondary);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .breadcrumbs a:hover {
    color: var(--accent-primary);
    text-decoration: underline;
  }

  .breadcrumbs p {
    margin: 0;
    color: var(--text-secondary);
  }

  .prose {
    line-height: 1.8;
    color: var(--text-primary);
  }

  .prose .post-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }

  .prose h1,
  .prose h2 {
    color: var(--accent-secondary);
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    line-height: 1.2;
  }

  .prose h2 {
    margin-top: 2.5rem;
    margin-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 0.5rem;
    font-size: 1.875rem;
  }

  .prose p {
    margin-bottom: 1.25rem;
    color: var(--text-primary);
  }

  .prose ul {
    list-style: none;
    padding-left: 1.5rem;
    margin-bottom: 1.25rem;
  }

  .prose ul li {
    position: relative;
    margin-bottom: 0.75rem;
    color: var(--text-primary);
  }

  .prose ul li::before {
    content: "→";
    position: absolute;
    left: -1.5rem;
    color: var(--accent-primary);
    font-weight: bold;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
    padding: 1rem 1.5rem;
    border-left: 4px solid var(--accent-primary);
    background: var(--secondary-bg);
    border-radius: 0.375rem;
  }

  /* Dark mode readability tweaks */
  @media (prefers-color-scheme: dark) {
    .prose h1,
    .prose h2 {
      color: var(--accent-primary); /* slightly brighter accent in dark mode */
    }

    .prose ul li::before {
      color: var(--accent-primary);
    }

    .prose .italic-note {
      background: color-mix(in srgb, var(--secondary-bg) 80%, white 20%);
    }
  }
</style>