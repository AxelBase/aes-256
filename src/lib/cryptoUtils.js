// src/lib/cryptoUtils.js
const ITERATIONS = 100000;
const SALT_LENGTH = 16;
const IV_LENGTH = 12;

/**
 * Derives a 256-bit AES key using PBKDF2
 */
async function deriveKey(passphrase, salt) {
	const encoder = new TextEncoder();
	const keyMaterial = await crypto.subtle.importKey(
		"raw",
		encoder.encode(passphrase),
		"PBKDF2",
		false,
		["deriveBits"]
	);

	const derivedBits = await crypto.subtle.deriveBits(
		{
			name: "PBKDF2",
			salt,
			iterations: ITERATIONS,
			hash: "SHA-256"
		},
		keyMaterial,
		256
	);

	return crypto.subtle.importKey(
		"raw",
		derivedBits,
		"AES-GCM",
		false,
		["encrypt", "decrypt"]
	);
}

/**
 * Encrypts plaintext using AES-256-GCM
 * Returns base64 encoded string (salt + iv + ciphertext)
 */
export async function encrypt(plaintext, passphrase) {
	if (!passphrase || passphrase.length < 8) {
		throw new Error("Passphrase must be at least 8 characters long");
	}

	const encoder = new TextEncoder();
	const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
	const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));

	const key = await deriveKey(passphrase, salt);

	const ciphertext = await crypto.subtle.encrypt(
		{ name: "AES-GCM", iv },
		key,
		encoder.encode(plaintext)
	);

	const combined = new Uint8Array(salt.length + iv.length + ciphertext.byteLength);
	combined.set(salt, 0);
	combined.set(iv, salt.length);
	combined.set(new Uint8Array(ciphertext), salt.length + iv.length);

	// Convert to base64
	return btoa(String.fromCharCode(...combined));
}

/**
 * Decrypts base64 ciphertext back to plaintext
 */
export async function decrypt(ciphertextBase64, passphrase) {
	if (!passphrase || passphrase.length < 8) {
		throw new Error("Passphrase must be at least 8 characters long");
	}

	try {
		const combined = Uint8Array.from(atob(ciphertextBase64), (c) => c.charCodeAt(0));

		const salt = combined.slice(0, SALT_LENGTH);
		const iv = combined.slice(SALT_LENGTH, SALT_LENGTH + IV_LENGTH);
		const ciphertext = combined.slice(SALT_LENGTH + IV_LENGTH);

		const key = await deriveKey(passphrase, salt);

		const decrypted = await crypto.subtle.decrypt(
			{ name: "AES-GCM", iv },
			key,
			ciphertext
		);

		return new TextDecoder().decode(decrypted);
	} catch (error) {
		throw new Error("Decryption failed. Invalid ciphertext or wrong passphrase.");
	}
}