<script>
  /** @type {{ features: string[] }} */
  let { features } = $props();
</script>

<section class="panel">
  <p class="status">⚠ MODULE EN CONSTRUCTION</p>

  <div class="loading" aria-hidden="true">
    <div class="loading-bar"></div>
  </div>

  <h2>Fonctionnalités prévues</h2>
  <ul>
    {#each features as feature (feature)}
      <li>{feature}</li>
    {/each}
  </ul>
</section>

<style>
  .panel {
    max-width: 640px;
    margin-top: 24px;
    padding: 28px;
    background: rgba(20, 24, 52, 0.7);
    backdrop-filter: blur(10px);
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
    box-shadow: inset 0 2px 0 #ffb347; /* liseré orange : chantier */
  }

  .status {
    margin: 0 0 14px;
    font-family: var(--font-mono);
    font-size: 13px;
    letter-spacing: 3px;
    color: #ffb347;
  }

  /* Barre de chargement qui défile en boucle */
  .loading {
    position: relative;
    overflow: hidden;
    height: 6px;
    margin-bottom: 24px;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.08);
  }

  .loading-bar {
    position: absolute;
    top: 0;
    left: -40%;
    width: 40%;
    height: 100%;
    border-radius: 3px;
    background: #ffb347;
    box-shadow: 0 0 10px #ffb347;
    animation: scan 2.2s ease-in-out infinite;
  }

  h2 {
    margin: 0 0 12px;
    font-family: var(--font-title);
    font-weight: 500;
    font-size: 15px;
    color: var(--text-primary);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  li {
    position: relative;
    padding-left: 22px;
  }

  /* Petit losange cyan devant chaque ligne */
  li::before {
    content: "";
    position: absolute;
    left: 2px;
    top: 7px;
    width: 8px;
    height: 8px;
    background: var(--accent);
    rotate: 45deg;
    box-shadow: 0 0 6px var(--accent);
  }

  @keyframes scan {
    to { left: 100%; }
  }
</style>