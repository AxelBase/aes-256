<script>
    import { encrypt } from '$lib/cryptoUtils.js';
    import { base } from '$app/paths';
    import { fade, fly } from 'svelte/transition';

    let plaintext = '';
    let passphrase = '';
    let ciphertext = '';
    let error = '';
    let loading = false;
    let showCopyTooltip = false;
    let showPassphrase = false;

    async function handleEncrypt() {
        if (!plaintext || !passphrase) return;
        error = '';
        loading = true;

        try {
            // Artificial delay for that "computing" feel (optional)
            await new Promise(r => setTimeout(r, 600));
            ciphertext = await encrypt(plaintext, passphrase);
        } catch (err) {
            error = err.message;
            ciphertext = '';
        } finally {
            loading = false;
        }
    }

    function copyToClipboard() {
        navigator.clipboard.writeText(ciphertext);
        showCopyTooltip = true;
        setTimeout(() => showCopyTooltip = false, 2000);
    }

    $: charProgress = (plaintext.length / 1000000) * 100;
</script>

<div class="container py-5 mb-5 d-flex flex-column align-items-center" in:fade={{ duration: 600 }}>
    <header class="text-center mb-5" in:fly={{ y: -20, duration: 800 }}>
        <h2 class="fw-bold display-4 mb-2" style="color: var(--accent-color-heading); text-transform: uppercase; letter-spacing: 2px;">
            <i class="bi bi-shield-lock me-2"></i>Encrypt
        </h2>
        <p class="opacity-75 lead">Transform your data into an unbreakable digital fortress.</p>
    </header>

    <div class="row w-100 justify-content-center">
        <div class="col-lg-8 col-xl-7">
            <div class="glass-panel p-4 p-md-5">
                <div class="mb-4">
                    <div class="d-flex justify-content-between align-items-end mb-2">
                        <label for="plaintext-input" class="form-label fw-bold small text-uppercase mb-0">
                            <i class="bi bi-terminal me-2" style="color: var(--accent-color)"></i>Source Message
                        </label>
                        <small class="opacity-50">{plaintext.length.toLocaleString()} chars</small>
                    </div>
                    <textarea
                        id="plaintext-input"
                        class="form-control glass-input textarea-lg"
                        placeholder="Type or paste your secret message here..."
                        bind:value={plaintext}
                        maxlength="1000000"
                    ></textarea>
                    <div class="progress mt-2" style="height: 2px; background: rgba(255,255,255,0.05)">
                        <div class="progress-bar" role="progressbar"
                             style="width: {charProgress}%; background: var(--accent-color); transition: width 0.3s ease;"></div>
                    </div>
                </div>

                <div class="mb-4">
                    <label for="passphrase-encrypt" class="form-label fw-bold small text-uppercase mb-2">
                        <i class="bi bi-key-fill me-2" style="color: var(--accent-color)"></i>Security Passphrase
                    </label>
                    <div class="input-group">
                        <input
                            id="passphrase-encrypt"
                            type={showPassphrase ? "text" : "password"}
                            class="form-control glass-input py-3 border-end-0"
                            placeholder="Enter a high-entropy key..."
                            bind:value={passphrase}
                        />
                        <button
                            class="btn glass-input border-start-0 px-3"
                            aria-label="button"
                            type="button"
                            on:click={() => showPassphrase = !showPassphrase}
                        >
                            <i class="bi {showPassphrase ? 'bi-eye-slash' : 'bi-eye'}"></i>
                        </button>
                    </div>
                    <div class="mt-2 d-flex flex flex-gap-2">
                        <div class="flex-grow-1" style="height: 4px; border-radius: 2px; background: {passphrase.length > 8 ? 'var(--accent-color)' : '#444'}"></div>
                        <div class="flex-grow-1" style="height: 4px; border-radius: 2px; background: {passphrase.length > 12 ? 'var(--accent-color)' : '#444'}"></div>
                        <div class="flex-grow-1" style="height: 4px; border-radius: 2px; background: {passphrase.length > 16 ? 'var(--accent-color)' : '#444'}"></div>
                    </div>
                </div>

                <div class="text-center">
                    <button
                        class="btn btn-lime btn-lg btn-bubbly px-5 py-3 w-100 shadow-lg mt-2"
                        on:click={handleEncrypt}
                        disabled={loading || !plaintext || !passphrase}
                    >
                        {#if loading}
                            <span class="spinner-border spinner-border-sm me-2"></span>
                            PROCESSING BYTES...
                        {:else}
                            GENERATE ENCRYPTED DATA <i class="bi bi-cpu ms-2"></i>
                        {/if}
                    </button>
                </div>
            </div>

            {#if error}
                <div class="alert alert-danger rounded-4 mt-4 glass-panel border-danger border-opacity-50 text-center" in:fly={{ y: 20 }}>
                    <i class="bi bi-exclamation-octagon-fill me-2"></i><strong>ENCRYPTION FAILED:</strong> {error}
                </div>
            {/if}

            {#if ciphertext}
            <div class="mt-5 pt-4 border-top border-white border-opacity-10" in:fly={{ y: 30, duration: 800 }}>
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="fw-bold m-0 text-uppercase small" style="letter-spacing: 1px;">
                        <i class="bi bi-box-seam me-2" style="color: var(--accent-color)"></i>Encrypted Output
                    </h5>
                    <button class="btn btn-outline-success btn-sm btn-bubbly px-4"
                            on:click={copyToClipboard}
                            style="border-color: var(--accent-color); color: var(--text-main);">
                        {#if showCopyTooltip}
                            <i class="bi bi-check2-all"></i> COPIED
                        {:else}
                            <i class="bi bi-clipboard-pulse me-1"></i> COPY TO CLIPBOARD
                        {/if}
                    </button>
                </div>
            
                <div class="position-relative">
                    <textarea
                        class="ciphertext-output"
                        readonly
                        bind:value={ciphertext}
                    ></textarea>
                    <div class="position-absolute bottom-0 end-0 p-3 opacity-25">
                        <i class="bi bi-shield-shaded display-6"></i>
                    </div>
                </div>
                <p class="text-center mt-3 small opacity-50">
                    <i class="bi bi-info-circle me-1"></i> This ciphertext is safe to share over insecure channels.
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