<script>
  import PageHeader from "../PageHeader.svelte";
  import ComingSoon from "../ComingSoon.svelte";
  import { settings, setReduceMotion } from "../../lib/settings.svelte.js";
</script>

<section class="page">
  <PageHeader module="// SYS · CONFIGURATION DU VAISSEAU" title="Paramètres" />

  <section class="panel">
    <h2>Affichage</h2>

    <label class="setting">
      <span class="text">
        <span class="name">Réduire les animations</span>
        <span class="desc">Coupe les effets animés : radar, étoiles, cadrans, reflets…</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={settings.reduceMotion}
        onchange={(event) => setReduceMotion(event.currentTarget.checked)}
      />
    </label>
  </section>

  <ComingSoon
    features={[
      "Gestion de la connexion Spotify",
      "Ville de la météo et préférences d'affichage",
    ]}
  />
</section>

<style>
  .panel {
    max-width: 640px;
    margin-top: 24px;
    padding: 24px 28px;
    background: rgba(20, 24, 52, 0.7);
    backdrop-filter: blur(10px);
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
    box-shadow: inset 0 2px 0 rgba(0, 217, 255, 0.55);
  }

  h2 {
    margin: 0 0 16px;
    font-family: var(--font-mono);
    font-weight: 400;
    font-size: 12px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  .setting {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    cursor: pointer;
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .name {
    font-weight: 600;
    color: var(--text-primary);
  }

  .desc {
    font-size: 13px;
    color: var(--text-muted);
  }

  /* --- L'interrupteur, dessiné uniquement avec des dégradés --- */
  input[role="switch"] {
    appearance: none;
    flex: none;
    margin: 0;
    width: 56px;
    height: 30px;
    border-radius: 15px;
    border: 1px solid rgba(155, 92, 255, 0.5);
    /* le rond blanc, à gauche */
    background:
      radial-gradient(circle at 15px 50%, #f4f6fb 9px, transparent 10px),
      rgba(155, 92, 255, 0.15);
    cursor: pointer;
    transition: background 0.2s;
  }

  /* Activé : le rond passe à droite et le fond s'allume en cyan */
  input[role="switch"]:checked {
    border-color: var(--accent);
    background:
      radial-gradient(circle at calc(100% - 15px) 50%, #060b1a 9px, transparent 10px),
      var(--accent);
    box-shadow: 0 0 12px rgba(0, 217, 255, 0.5);
  }

  input[role="switch"]:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
</style>