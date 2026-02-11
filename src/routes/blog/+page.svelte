<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    { href: '/blog/posts/post1', title: 'Understanding Blockchain Reward Simulation', description: 'An introduction to how reward simulators model staking returns using mathematical compounding.' },
    { href: '/blog/posts/post2', title: 'The Math Behind Monthly Compounding', description: 'Deep dive into the formula used: reward = principal × (APY/100)/12, and how it accumulates over time.' },
    { href: '/blog/posts/post3', title: 'Why APY Matters in Staking', description: 'Explaining Annual Percentage Yield and its role in projecting long-term blockchain rewards.' },
    { href: '/blog/posts/post4', title: 'Interpreting Cumulative Reward Tables', description: 'How to read period-by-period reward growth and understand total returns over time.' },
    { href: '/blog/posts/post5', title: 'Limitations of Reward Projections', description: 'Key assumptions: constant APY, no fees, no slashing — and why real-world results may vary.' },
    { href: '/blog/posts/post6', title: 'Comparing Different Staking Durations', description: 'Analyzing short-term vs. long-term staking and the power of extended compounding periods.' },
    { href: '/blog/posts/post7', title: 'Using the Simulator for Planning', description: 'Practical tips on using this tool to estimate returns across various networks and strategies.' },
  ];
</script>

<svelte:head>
  <title>Blog | Blockchain Reward Simulator</title>
  <meta name="description" content="Technical insights, explanations, and guides on blockchain reward calculation, compounding mechanics, and staking simulation." />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1>Blog: Blockchain Reward Insights</h1>
    <p class="subtitle">
      In-depth articles explaining the mechanics of blockchain staking rewards, compounding calculations, and how this simulator helps model real-world outcomes.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article →</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 3rem;
    border-bottom: 1px solid var(--glass-border);
    padding-bottom: 2rem;
  }

  .blog-header h1 {
    font-size: 2.8rem;
    margin-bottom: 1rem;
    color: var(--color-text-main);
  }

  .subtitle {
    font-size: 1.1rem;
    color: var(--color-text-muted);
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.7;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .post-card {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-card);
    text-decoration: none;
    transition: var(--transition-smooth);
    height: 100%;
    overflow: hidden;
    box-shadow: var(--glass-shadow);
    color: var(--color-text-main);
  }

  .post-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px var(--brand-salmon-alpha);
  }

  .post-card .card-body {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 1.75rem;
  }

  .post-title {
    font-size: 1.25rem;
    color: var(--brand-salmon);
    margin-bottom: 0.75rem;
    font-weight: 600;
  }

  .post-description {
    color: var(--color-text-muted);
    flex-grow: 1;
    margin-bottom: 1rem;
    font-size: 0.95rem;
    line-height: 1.6;
  }

  .read-more {
    color: var(--brand-salmon);
    font-weight: 600;
    align-self: flex-start;
    transition: transform 0.3s ease;
  }

  .post-card:hover .read-more {
    transform: translateX(8px);
  }

  /* Subtle hover background tint – works in both modes */
  .post-card:hover {
    background: color-mix(in srgb, var(--brand-salmon) 5%, transparent);
  }

  /* Ensure good contrast in dark mode */
  @media (prefers-color-scheme: dark) {
    .post-card:hover {
      background: color-mix(in srgb, var(--brand-salmon) 8%, transparent);
    }
  }
</style>