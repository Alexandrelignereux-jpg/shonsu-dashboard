<script>
  /**
   * @type {{
   *   percent: number,
   *   color: string,
   *   value: string,
   *   sub: string,
   *   label: string,
   *   ariaLabel: string
   * }}
   */
  let { percent, color, value, sub, label, ariaLabel } = $props();

  // Longueur du cercle (rayon 52) : 2 × π × r
  const CIRCUMFERENCE = 2 * Math.PI * 52;

  // Longueur de l'arc coloré, bloquée entre 0 et 100 %
  let dash = $derived((Math.min(Math.max(percent, 0), 100) / 100) * CIRCUMFERENCE);
</script>

<div class="gauge" style="--color: {color}">
  <div class="dial">
    <!-- Anneau pointillé qui tourne lentement (décor) -->
    <svg class="spin" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="58.5" fill="none" stroke="rgba(201,176,255,0.45)" stroke-width="1" stroke-dasharray="2 5" />
      <circle cx="60" cy="1.5" r="1.8" fill="#00d9ff" />
    </svg>

    <!-- Le cadran : un cercle gris + un arc coloré par-dessus -->
    <svg viewBox="0 0 120 120" role="img" aria-label={ariaLabel}>
      <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="8" />
      <circle
        class="progress"
        cx="60"
        cy="60"
        r="52"
        fill="none"
        stroke-width="8"
        stroke-linecap="round"
        stroke-dasharray="{dash} {CIRCUMFERENCE}"
        transform="rotate(-90 60 60)"
      />
    </svg>

    <div class="center">
      <span class="value">{value}</span>
      <span class="sub">{sub}</span>
    </div>
  </div>

  <p class="label">{label}</p>
</div>

<style>
  .gauge {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .dial {
    position: relative;
    width: 150px;
    height: 150px;
  }

  .dial svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .progress {
    stroke: var(--color);
    filter: drop-shadow(0 0 6px var(--color));
    transition: stroke-dasharray 0.6s ease; /* l'arc se remplit en douceur */
  }

  .spin {
    animation: spin 40s linear infinite;
  }

  .center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .value {
    font-family: var(--font-title);
    font-weight: 700;
    font-size: 30px;
    color: var(--text-primary);
    text-shadow: 0 0 14px rgba(244, 246, 251, 0.6);
  }

  .sub {
    font-size: 12px;
    color: var(--text-muted);
  }

  .label {
    margin: 0;
    font-family: var(--font-title);
    font-size: 14px;
    letter-spacing: 2px;
    color: var(--color);
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
</style>