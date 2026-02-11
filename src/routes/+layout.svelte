<script lang="ts">
    import { base } from '$app/paths';
    import '../app.css';
    import { onMount } from 'svelte';
    import { fade, fly } from 'svelte/transition';

    const currentYear = new Date().getFullYear();

    let isDropdownOpen = false;
    let currentTheme = 'light';

    let canvas: HTMLCanvasElement;
    let particles: any[] = [];
    let mouse = { x: -9999, y: -9999 };
    let scrollY = 0;

    /* CONFIG - Tuned for Neon Theme */
    const PARTICLE_COUNT = 280;    
    const BASE_SIZE = 18;
    const MAX_SIZE = 45;
    const UPWARD_SPEED = 2.5;
    const ATTRACTION_RADIUS = 200;
    const SAFE_ZONE = 40;
    const ATTRACTION_FORCE = 0.4;

    function logInfo(msg: string, data?: any) { console.log(`[AxelBase INFO] ${msg}`, data ?? ''); }
    function logError(msg: string, err: any) { console.error(`[AxelBase ERROR] ${msg}`, err); }

    function clickOutside(node: HTMLElement) {
        const handleClick = (event: MouseEvent) => {
            if (node && !node.contains(event.target as Node)) {
                node.dispatchEvent(new CustomEvent('click_outside'));
            }
        };
        document.addEventListener('click', handleClick, true);
        return { destroy() { document.removeEventListener('click', handleClick, true); } };
    }

    function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
    function closeDropdown() { isDropdownOpen = false; }
    
    function toggleTheme() {
        try {
            const theme = document.body.dataset.bsTheme === 'dark' ? 'light' : 'dark';
            document.body.dataset.bsTheme = theme;
            currentTheme = theme;
            logInfo("Theme switched", theme);
        } catch (err) { logError("toggleTheme failed", err); }
    }

    /* =========================
        CANVAS BINARY ENGINE
    ========================== */
    function resizeCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles() {
        particles = Array.from({ length: PARTICLE_COUNT }).map(() => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            baseYSpeed: UPWARD_SPEED + Math.random() * 1.5,
            size: BASE_SIZE + Math.random() * 15,
            value: Math.random() > 0.5 ? '1' : '0',
            opacity: 0.2 + Math.random() * 0.5,
            fadeDir: Math.random() > 0.5 ? 1 : -1,
            vx: 0,
            vy: 0,
            depth: Math.floor(Math.random() * 3), 
        }));
    }

    function drawParticle(ctx: CanvasRenderingContext2D, p: any) {
        const isDark = currentTheme === 'dark';
        const activeGreen = "#00ff41";
        const darkGreen = "#006400";

        ctx.globalAlpha = p.opacity;
        ctx.font = `bold ${p.size}px monospace`;
        ctx.textAlign = "center";

        let glow = p.depth === 2 ? 15 : p.depth === 1 ? 8 : 2;
        if (!isDark) glow /= 2;

        ctx.fillStyle = isDark ? activeGreen : darkGreen;
        ctx.shadowColor = activeGreen;
        ctx.shadowBlur = glow;

        ctx.fillText(p.value, p.x, p.y);
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }

    function animateParticles(ctx: CanvasRenderingContext2D) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            let scrollBoost = scrollY * 0.002;
            p.y -= (p.baseYSpeed + scrollBoost);
            if (p.y < -60) { 
                p.y = canvas.height + 60; 
                p.x = Math.random() * canvas.width; 
            }
            p.opacity += 0.005 * p.fadeDir;
            if (p.opacity <= 0.1 || p.opacity >= 0.8) p.fadeDir *= -1;
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < ATTRACTION_RADIUS) {
                const angle = Math.atan2(dy, dx);
                if (dist > SAFE_ZONE) {
                    const force = (1 - dist / ATTRACTION_RADIUS) * ATTRACTION_FORCE;
                    p.vx += Math.cos(angle) * force;
                    p.vy += Math.sin(angle) * force;
                } else {
                    const pushForce = 1.2;
                    p.vx -= Math.cos(angle) * pushForce;
                    p.vy -= Math.sin(angle) * pushForce;
                }
                p.size += 0.5; if (p.size > MAX_SIZE) p.size = MAX_SIZE;
            } else { 
                p.size *= 0.99; 
                if (p.size < BASE_SIZE) p.size = BASE_SIZE;
                p.vx *= 0.94; 
                p.vy *= 0.94; 
            }
            p.x += p.vx;
            p.y += p.vy;
            drawParticle(ctx, p);
        });
        requestAnimationFrame(() => animateParticles(ctx));
    }

    onMount(() => {
        try {
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error("Canvas context unavailable");
            currentTheme = document.body.dataset.bsTheme || 'light';
            resizeCanvas();
            createParticles();
            animateParticles(ctx);
            window.addEventListener('resize', resizeCanvas);
            window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
            window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
            window.addEventListener('scroll', () => { scrollY = window.scrollY; });
        } catch (err) { logError("Initialization failed", err); }
    });
</script>

<canvas bind:this={canvas} class="binary-canvas"></canvas>

<header class="fixed-top px-3 py-3" style="z-index: 1050;">
    <nav class="glass-panel container d-flex align-items-center justify-content-between py-2 px-4 shadow-lg">
        
        <div class="d-flex align-items-center gap-2 gap-md-4">
            <a href="{base}/" class="d-flex align-items-center text-decoration-none logo-group">
                <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="navbar-logo me-2" />
                <span class="fw-bold fs-4 d-none d-sm-inline" style="color: var(--text-main); letter-spacing: -1px;">AxelBase</span>
            </a>

            <div class="d-flex gap-2 ms-2">
                <button class="btn btn-outline-dark btn-bubbly px-2 py-2" on:click={toggleTheme} aria-label="Toggle Theme" style="border-color: var(--glass-border); color: var(--text-main);">
                    {#if currentTheme === 'light'}
                        <i class="bi bi-moon-stars-fill"></i>
                    {:else}
                        <i class="bi bi-sun-fill"></i>
                    {/if}
                </button>

                <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
                    <button class="btn btn-lime btn-bubbly d-flex align-items-center gap-2 px-3 py-2 shadow-sm" on:click={toggleDropdown}>
                        <i class="bi bi-cup-hot-fill"></i>
                        <span class="d-none d-md-inline small fw-bold">Support</span>
                    </button>

                    {#if isDropdownOpen}
                        <div class="coffee-dropdown glass-panel shadow-lg" transition:fly={{ y: 10, duration: 300 }}>
                            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown}>
                                <span>$3</span> One Coffee
                            </a>
                            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown}>
                                <span>$5</span> Two Coffees
                            </a>
                            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown}>
                                <span>$10</span> Three Coffees
                            </a>
                            <div class="dropdown-divider border-top border-success border-opacity-25 my-1"></div>
                            <a href="https://buymeacoffee.com/axelbase" target="_blank" on:click={closeDropdown} class="fw-bold">
                                Custom Amount
                            </a>
                            <a href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Support%20Privacy" 
                               on:click={closeDropdown} 
                               class="crypto-link">
                                <span><i class="bi bi-currency-bitcoin"></i></span> Crypto (BTC)
                            </a>
                        </div>
                    {/if}
                </div>
            </div>
        </div>

        <ul class="d-none d-lg-flex align-items-center gap-4 m-0 list-unstyled">
            <li><a class="nav-link-custom" href="{base}/">Home</a></li>
            <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
            <li><a class="nav-link-custom" href="{base}/#how-to-use">How to Use</a></li>
            <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
            <li><a class="btn btn-lime btn-bubbly px-4" href="{base}/blog">Blog</a></li>
        </ul>
    </nav>
</header>

<main class="container py-5 mt-5 pt-5 min-vh-100">
    <slot />
</main>

<footer class="glass-panel mx-3 mb-4 py-3 px-4 shadow">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small">
        <p class="m-0 fw-semibold opacity-75">© {currentYear} AxelBase <span style="color: var(--accent-color)">AES-256</span> Encryptor</p>
        <div class="d-flex gap-4 mt-3 mt-md-0">
            <a href="{base}/privacy" class="text-decoration-none nav-link-custom">Privacy</a>
            <a href="{base}/terms" class="text-decoration-none nav-link-custom">Terms</a>
        </div>
    </div>
</footer>

<style>
    .navbar-logo { height: 32px; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
    .logo-group:hover .navbar-logo { transform: rotate(15deg) scale(1.2); filter: drop-shadow(0 0 8px var(--accent-color)); }

    .coffee-dropdown {
        position: absolute;
        top: 130%;
        right: 0;
        width: 210px;
        overflow: hidden;
        z-index: 1100;
        padding: 0.6rem;
        background: var(--glass-bg);
        border: 1px solid var(--accent-color);
        border-radius: 16px;
    }
    
    .coffee-dropdown a {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 14px;
        color: var(--text-main);
        text-decoration: none;
        font-size: 0.85rem;
        font-weight: 500;
        border-radius: 12px;
        transition: all 0.2s;
    }
    
    .coffee-dropdown a:hover {
        background: rgba(0, 255, 65, 0.15);
        color: var(--accent-color);
        transform: translateX(4px);
    }
    
    .coffee-dropdown span {
        font-weight: bold;
        color: var(--accent-color);
    }

    .crypto-link {
        border-top: 1px solid rgba(0, 255, 65, 0.1);
        margin-top: 4px;
        padding-top: 12px !important;
    }

    @media (max-width: 768px) {
        .coffee-dropdown { left: 0; right: auto; }
    }
</style>