<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Introducing the AES-256 Text Encryptor | AES-256 Encryptor Blog</title>
	<meta name="description" content="Learn about this fully client-side AES-256-GCM encryption tool that keeps your text private by performing every operation directly in your browser." />
	<meta property="og:title" content="Introducing the AES-256 Text Encryptor | AES-256 Encryptor Blog" />
	<meta property="og:description" content="Learn about this fully client-side AES-256-GCM encryption tool that keeps your text private by performing every operation directly in your browser." />
	<meta property="og:url" content="{base}/blog/posts/post1" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/blog">Blog</a>
		<span>/</span>
		<p>Introducing the AES-256 Text Encryptor</p>
	</div>

	<article class="prose">
		<h1>Introducing the AES-256 Text Encryptor</h1>

		<p class="post-meta">Published: February 10, 2026</p>

		<p>The AES-256 Text Encryptor is a straightforward, privacy-focused web utility built to let anyone encrypt and decrypt sensitive text messages, notes, or documents directly inside their web browser. No account is needed, no data is uploaded, and nothing is stored on any server. Every cryptographic step happens locally using only the browser's built-in Web Crypto API.</p>

		<p>At its core, the tool relies on AES-256 in GCM mode. This combination is widely regarded as one of the strongest symmetric encryption standards available today. AES-256 uses a 256-bit key, which provides an enormous number of possible combinations, making brute-force attacks practically impossible with current technology. GCM mode adds an important layer of protection by verifying that the encrypted message has not been altered during transmission or storage.</p>

		<h2>Why Client-Side Encryption Matters</h2>

		<p>Many online encryption services require you to upload your text to a remote server. Even when those services promise end-to-end encryption, you must trust the provider not to log your data, keep copies, or suffer a breach. By contrast, this utility never leaves your device. The plaintext, passphrase, and resulting ciphertext remain exclusively in your browser memory. Once you close the tab, everything is gone.</p>

		<p>This design is especially valuable when working with personal notes, passwords, confidential correspondence, legal documents, or any information you do not want exposed to third parties. Because the tool is completely static and hosted on GitHub Pages, you can even verify the source code yourself or run it locally if extra caution is required.</p>

		<h2>Simple Yet Powerful Workflow</h2>

		<p>Using the encrypt page is intuitive. Paste or type your text, enter a strong passphrase of at least eight characters, and click the Encrypt button. Within seconds you receive a base64-encoded string that safely bundles the random salt, initialization vector, authentication tag, and ciphertext. On the decrypt side, paste that string and the exact same passphrase to recover the original message. If anything is wrong—the passphrase is incorrect, the ciphertext was corrupted, or the data was tampered with—the tool immediately shows a clear error message instead of returning garbage.</p>

		<p>The maximum input size of one million characters gives plenty of room for long journal entries, email drafts, or project documentation while still keeping performance smooth on modern devices.</p>

		<p>Future articles in this series will explore the technical details of key derivation, authenticated encryption, passphrase strength, and common pitfalls so you can use the tool with confidence and maximum security.</p>
	</article>
</div>

<style>
.post-layout {
  max-width: 800px;
  margin: 0 auto;
  padding-top: 2rem;
  padding-bottom: 4rem;
  background: var(--card-bg);
  border-radius: 0.75rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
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
</style>