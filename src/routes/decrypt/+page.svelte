<script>
    import { decrypt } from '$lib/cryptoUtils.js';
    import { fade, fly } from 'svelte/transition';

    let ciphertext = '';
    let passphrase = '';
    let plaintext = '';
    let error = '';
    let loading = false;
    let showCopyTooltip = false;
    let showPassphrase = false;

    async function handleDecrypt() {
        if (!ciphertext || !passphrase) return;
        error = '';
        loading = true;

        try {
            // Optional: small delay to show processing
            await new Promise(r => setTimeout(r, 400));
            plaintext = await decrypt(ciphertext, passphrase);
        } catch (err) {
            error = "Decryption failed. Please check your passphrase and ciphertext.";
            plaintext = '';
        } finally {
            loading = false;
        }
    }

    function copyPlaintext() {
        try {
            navigator.clipboard.writeText(plaintext);
            showCopyTooltip = true;
            setTimeout(() => showCopyTooltip = false, 2000);
        } catch (err) {
            console.error("Copy failed", err);
        }
    }
</script>

<div class="container py-5 mb-5 d-flex flex-column align-items-center" in:fade={{ duration: 600 }}>
    <!-- Header -->
    <header class="text-center mb-4" in:fly={{ y: -20, duration: 800 }}>
        <h2 class="fw-bold display-5" style="color: var(--accent-color-heading); text-transform: uppercase; letter-spacing: 1.5px;">
            <i class="bi bi-unlock-fill me-2"></i>Decrypt
        </h2>
        <p class="opacity-75 lead">Restore your original message using your secure passphrase.</p>
    </header>

    <div class="row w-100 justify-content-center">
        <div class="col-lg-8 col-xl-7">
            <!-- Decryption Form -->
            <div class="glass-panel p-4 p-md-5">
                <!-- Ciphertext Input -->
                <div class="mb-4">
                    <label for="ciphertext-input" class="form-label fw-bold small text-uppercase mb-2">
                        <i class="bi bi-file-earmark-lock2 me-2" style="color: var(--accent-color)"></i>Ciphertext (Base64)
                    </label>
                    <textarea
                        id="ciphertext-input"
                        class="form-control glass-input textarea-lg"
                        placeholder="Paste your encrypted ciphertext here..."
                        bind:value={ciphertext}
                    ></textarea>
                </div>

                <!-- Passphrase Input -->
                <div class="mb-4">
                    <label for="passphrase-decrypt" class="form-label fw-bold small text-uppercase mb-2">
                        <i class="bi bi-key-fill me-2" style="color: var(--accent-color)"></i>Passphrase
                    </label>
                    <div class="input-group">
                        <input
                            id="passphrase-decrypt"
                            type={showPassphrase ? "text" : "password"}
                            class="form-control glass-input py-3 border-end-0"
                            placeholder="Enter your decryption passphrase..."
                            bind:value={passphrase}
                        />
                        <button
                            class="btn glass-input border-start-0 px-3"
                            type="button"
                            on:click={() => showPassphrase = !showPassphrase}
                            aria-label="Toggle Passphrase Visibility"
                        >
                            <i class="bi {showPassphrase ? 'bi-eye-slash' : 'bi-eye'}"></i>
                        </button>
                    </div>
                </div>

                <!-- Decrypt Button -->
                <div class="text-center">
                    <button
                        class="btn btn-lime btn-lg btn-bubbly px-5 py-3 w-100 shadow-lg mt-2"
                        on:click={handleDecrypt}
                        disabled={loading || !ciphertext || !passphrase}
                    >
                        {#if loading}
                            <span class="spinner-border spinner-border-sm me-2"></span>
                            PROCESSING...
                        {:else}
                            DECRYPT NOW <i class="bi bi-unlock ms-2"></i>
                        {/if}
                    </button>
                </div>
            </div>

            <!-- Error -->
            {#if error}
                <div class="alert alert-warning border-0 rounded-4 mt-4 glass-panel shadow-sm border-warning border-opacity-25 text-center" in:fly={{ y: 20 }}>
                    <i class="bi bi-exclamation-circle-fill me-2"></i><strong>Warning:</strong> {error}
                </div>
            {/if}

            <!-- Plaintext Output -->
            {#if plaintext}
                <div class="mt-5 pt-4 border-top border-white border-opacity-10" in:fly={{ y: 30, duration: 800 }}>
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h5 class="fw-bold m-0 text-uppercase small" style="letter-spacing: 1px;">
                            <i class="bi bi-eye me-2" style="color: var(--accent-color)"></i>Decrypted Plaintext
                        </h5>
                        <button
                            class="btn btn-outline-success btn-sm btn-bubbly px-4"
                            on:click={copyPlaintext}
                            style="border-color: var(--accent-color); color: var(--text-main);"
                        >
                            {#if showCopyTooltip}
                                <i class="bi bi-check2-all"></i> COPIED
                            {:else}
                                <i class="bi bi-clipboard-pulse me-1"></i> COPY
                            {/if}
                        </button>
                    </div>

                    <textarea
                        class="form-control glass-input textarea-lg"
                        readonly
                        bind:value={plaintext}
                    ></textarea>

                    <p class="text-center mt-3 small opacity-50">
                        <i class="bi bi-info-circle me-1"></i> Your message is restored and safe for review.
                    </p>
                </div>
            {/if}
        </div>
    </div>
</div>

<style>
    .glass-input {
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        color: var(--text-main);
        border-radius: 14px;
        transition: all 0.3s ease;
    }
    .glass-input:focus {
        background: var(--glass-bg);
        border-color: var(--accent-color);
        box-shadow: 0 0 15px rgba(0, 255, 65, 0.15);
        color: var(--text-main);
    }
    .textarea-lg {
        min-height: 180px;
        resize: vertical;
    }
</style>
