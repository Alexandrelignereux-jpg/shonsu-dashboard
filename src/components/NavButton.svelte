<script>
  /**
   * @type {{
   *   icon: any,
   *   label: string,
   *   code: string,
   *   active: boolean,
   *   onclick: () => void
   * }}
   */
  let { icon: Icon, label, code, active, onclick } = $props();
</script>

<button
  type="button"
  class="nav-btn"
  class:active
  aria-current={active ? "page" : undefined}
  {onclick}
>
  <span class="hex"><Icon size={18} /></span>
  <span class="label">{label}</span>

  {#if active}
    <!-- Jauge d'énergie : seulement sur le bouton actif -->
    <span class="bars" aria-hidden="true">
      <span></span><span></span><span></span><span></span>
    </span>
  {:else}
    <span class="code">{code}</span>
  {/if}
</button>

<style>
  .nav-btn {
    position: relative;
    overflow: hidden;
    width: 100%;
    min-height: 52px;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 6px 12px 6px 8px;
    border: 1px solid transparent;
    background: transparent;
    color: var(--text);
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    text-align: left;
    cursor: pointer;
    /* Coins coupés en haut à droite et en bas à gauche */
    clip-path: polygon(
      0 0,
      calc(100% - 14px) 0,
      100% 14px,
      100% 100%,
      14px 100%,
      0 calc(100% - 14px)
    );
    transition:
      background 0.2s,
      border-color 0.2s,
      color 0.2s,
      padding 0.2s;
  }

  .nav-btn:hover {
    background: rgba(0, 217, 255, 0.06);
    border-color: rgba(0, 217, 255, 0.35);
    color: var(--text-primary);
    padding-left: 12px;
  }

  /* L'hexagone : une forme extérieure colorée (le liseré)... */
  .hex {
    position: relative;
    flex: none;
    width: 38px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
    background: rgba(155, 92, 255, 0.6);
  }

  /* ...et une forme intérieure sombre, un peu plus petite */
  .hex::before {
    content: "";
    position: absolute;
    inset: 1.5px;
    clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
    background: #0d1430;
  }

  .hex :global(svg) {
    position: relative;
    color: #c9b0ff;
  }

  .nav-btn:hover .hex {
    background: var(--accent);
  }

  .nav-btn:hover .hex :global(svg) {
    color: var(--accent);
  }

  .code {
    margin-left: auto;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 1px;
    color: var(--text-muted);
  }

  /* Bouton actif */
  .nav-btn.active {
    background: linear-gradient(
      90deg,
      rgba(0, 217, 255, 0.16),
      rgba(0, 217, 255, 0.03)
    );
    border-color: rgba(0, 217, 255, 0.7);
    color: var(--text-primary);
  }

  .nav-btn.active .hex {
    background: var(--accent);
    filter: drop-shadow(0 0 8px var(--accent));
  }

  .nav-btn.active .hex::before {
    background: #0b2a44;
  }

  .nav-btn.active .hex :global(svg) {
    color: #7aeaff;
  }

  /* Reflet lumineux qui balaie le bouton actif */
  .nav-btn.active::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      100deg,
      transparent 35%,
      rgba(255, 255, 255, 0.14) 50%,
      transparent 65%
    );
    transform: translateX(-100%);
    animation: sweep 3.2s ease-in-out infinite;
  }

  /* Jauge d'énergie */
  .bars {
    margin-left: auto;
    display: flex;
    align-items: flex-end;
    gap: 2px;
    height: 16px;
  }

  .bars span {
    width: 3px;
    background: var(--accent);
    box-shadow: 0 0 6px var(--accent);
  }

  .bars span:nth-child(1) {
    height: 5px;
  }
  .bars span:nth-child(2) {
    height: 8px;
  }
  .bars span:nth-child(3) {
    height: 11px;
  }
  .bars span:nth-child(4) {
    height: 15px;
    animation: pulse 1.4s ease-in-out infinite;
  }

  @keyframes sweep {
    to {
      transform: translateX(100%);
    }
  }

  @keyframes pulse {
    50% {
      opacity: 0.3;
    }
  }

  /* --- Sur téléphone : juste l'hexagone --- */
  @media (max-width: 768px) {
    .nav-btn,
    .nav-btn:hover,
    .nav-btn.active {
      min-height: 52px;
      padding: 4px;
      justify-content: center;
      border: 0;
      background: transparent;
      clip-path: none;
    }

    .nav-btn.active::after,
    .code,
    .bars {
      display: none;
    }

    .hex {
      width: 34px;
      height: 38px;
    }

    /* Le texte disparaît à l'écran, mais reste lu par les lecteurs d'écran */
    .label {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
</style>
