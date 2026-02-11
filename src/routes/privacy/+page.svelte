<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Privacy Policy | AES-256 Encryptor</title>
	<meta name="description" content="This AES-256 Encryptor/Decrypter is fully client-side and collects no personal data, usage logs, or input content of any kind." />
	<meta property="og:title" content="Privacy Policy | AES-256 Encryptor" />
	<meta property="og:description" content="This AES-256 Encryptor/Decrypter is fully client-side and collects no personal data, usage logs, or input content of any kind." />
	<meta property="og:url" content="{base}/privacy" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Privacy Policy</p>
	</div>

	<article class="prose">
		<h1>Privacy Policy</h1>

		<p class="post-meta">Effective Date: February 11, 2026</p>

		<h2>1. Introduction</h2>
		<p>Welcome to the <strong>AES-256 Encryptor/Decrypter</strong>, a free, open-source, client-side web utility hosted as a static site. This Privacy Policy explains our practices regarding any information related to your use of the tool. Because the application runs <strong>entirely in your browser</strong> using only the Web Crypto API, <strong>we collect, store, transmit, or process no personal data, usage data, or content whatsoever</strong>. This policy exists to provide full transparency and to confirm our strict <em>zero-data-collection</em> commitment.</p>

		<h2>2. Information We Do Not Collect</h2>
		<p>We do not collect or have access to:</p>
		<ul>
			<li><strong>Personal Identifiable Information</strong> (names, email addresses, IP addresses, device identifiers)</li>
			<li><strong>Passphrases or plaintext</strong> — these never leave your device</li>
			<li><strong>Ciphertext or any input/output</strong> — all encryption/decryption is local</li>
			<li><strong>Usage analytics</strong> (page views, session duration, click events)</li>
			<li><strong>Browser fingerprinting data</strong> or any telemetry</li>
		</ul>
		<p>No server exists to receive data. The site is deployed statically on GitHub Pages with no backend, no database, and no logging.</p>

		<h2>3. How the Tool Operates</h2>
		<p>All functionality — key derivation via PBKDF2, AES-256-GCM encryption/decryption, random salt/IV generation, and base64 encoding — occurs <strong>exclusively client-side</strong>. Your browser’s memory holds the data temporarily during use. Closing the tab or refreshing the page clears everything. We do not use <em>localStorage</em>, <em>sessionStorage</em>, IndexedDB, or any persistent mechanism.</p>

		<h2>4. Cookies and Tracking Technologies</h2>
		<p>The AES-256 Encryptor/Decrypter <strong>does not use cookies</strong>, tracking pixels, web beacons, fingerprinting scripts, or any form of user tracking. No third-party scripts are loaded that could monitor behavior.</p>

		<h2>5. Third-Party Services</h2>
		<p>We do not integrate analytics (Google Analytics, Plausible, etc.), advertising, CDNs with tracking, or any external API calls. The only external resource is Bootstrap CSS/JS from a public CDN, which does not collect user data when used as static assets.</p>

		<h2>6. Security Considerations</h2>
		<p>Because we collect nothing, there is no risk of data breach on our side. However, security depends on:</p>
		<ul>
			<li>Choosing a <strong>strong, unique passphrase</strong></li>
			<li>Safely transmitting ciphertext and passphrase separately</li>
			<li>Using an up-to-date, secure browser</li>
		</ul>
		<p>We are not responsible for loss or compromise of data due to weak passphrases, insecure devices, or user actions after encryption.</p>

		<h2>7. Children’s Privacy</h2>
		<p>The tool is not directed to children under 13. We do not knowingly collect data from children. If you believe a child has used the service, please contact us.</p>

		<h2>8. Changes to This Policy</h2>
		<p>We may revise this Privacy Policy. Updates will appear here with a new effective date. Continued use after changes constitutes acceptance.</p>

		<h2>9. Contact</h2>
		<p>For questions about this policy, open an issue on the <a href="https://github.com/axelbase/aes-256" target="_blank" rel="noopener">GitHub repository</a>.</p>

		<p class="italic-note">By using this tool you acknowledge that <strong>no data is collected or shared</strong>. Your privacy is protected by design.</p>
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