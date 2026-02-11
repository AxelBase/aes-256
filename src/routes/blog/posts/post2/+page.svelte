<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>How AES-256-GCM Provides Authenticated Encryption | AES-256 Encryptor Blog</title>
	<meta name="description" content="Understand why AES-256 in Galois/Counter Mode delivers both strong confidentiality and tamper detection in this client-side encryption utility." />
	<meta property="og:title" content="How AES-256-GCM Provides Authenticated Encryption | AES-256 Encryptor Blog" />
	<meta property="og:description" content="Understand why AES-256 in Galois/Counter Mode delivers both strong confidentiality and tamper detection in this client-side encryption utility." />
	<meta property="og:url" content="{base}/blog/posts/post2" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/blog">Blog</a>
		<span>/</span>
		<p>How AES-256-GCM Provides Authenticated Encryption</p>
	</div>

	<article class="prose">
		<h1>How AES-256-GCM Provides Authenticated Encryption</h1>

		<p class="post-meta">Published: February 10, 2026</p>

		<p>AES-256-GCM is the encryption algorithm chosen for this utility because it simultaneously achieves two critical security goals: confidentiality and authenticity. Confidentiality means only someone who knows the correct passphrase can read the original text. Authenticity means any attempt to modify the encrypted message will be instantly detected during decryption.</p>

		<p>AES stands for Advanced Encryption Standard and the 256 refers to the key length in bits. A longer key exponentially increases the effort required for an attacker to guess it. The GCM part—Galois/Counter Mode—builds on the basic AES block cipher by turning it into a stream cipher while attaching a special authentication tag to every encrypted message.</p>

		<h2>The Role of the Authentication Tag</h2>

		<p>During encryption, GCM calculates a short but cryptographically strong tag based on both the ciphertext and any associated data. This tag is bundled together with the initialization vector and the salt in the final base64 output you see. When you attempt to decrypt, the browser recomputes the tag using the provided passphrase and the received ciphertext. If even one bit has been flipped—whether by accident during copy-paste or deliberately by an attacker—the tags will not match and decryption fails with a clear error.</p>

		<p>This property protects against many real-world threats. For example, if someone intercepts your encrypted note and tries to change a few words before forwarding it, the recipient will know the message was tampered with. Without authentication, altered ciphertext could silently decrypt to misleading or dangerous content.</p>

		<h2>Why Not Just AES-CBC or AES-CTR?</h2>

		<p>Older modes such as CBC provide confidentiality but offer no built-in way to detect tampering. An attacker who understands the format can sometimes flip bits to produce predictable changes in the decrypted text. Counter mode improves performance but still lacks integrity protection. GCM solves both problems efficiently in modern browsers, which is why it has become the recommended choice for new applications that need strong security without complexity.</p>

		<p>In this utility the entire GCM process—including tag verification—runs through the Web Crypto API, a carefully audited browser feature available in all major browsers. You get military-grade encryption without installing software or trusting external services.</p>

		<p>Mastering passphrase selection and safe handling of the resulting ciphertext will further strengthen your protection. Those topics are covered in upcoming articles.</p>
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