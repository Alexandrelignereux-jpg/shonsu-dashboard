<script>
  import { signIn, enterDemo } from "../lib/auth.svelte.js";
  import { DEMO_MODE } from "../lib/config.js";
  let email = $state("");
  let password = $state("");
  let error = $state("");
  let loading = $state(false);

  /** @param {SubmitEvent} event */
  async function handleSubmit(event) {
    event.preventDefault();
    error = "";
    loading = true;

    try {
      await signIn(email, password);
      // Pas besoin de changer de page : auth.isLoggedIn passe à true,
      // et App affiche le dashboard tout seul.
    } catch {
      error = "Accès refusé : identifiants incorrects.";
    } finally {
      loading = false;
    }
  }
</script>

<main class="airlock">
  <section class="energy">
    <div class="energy-in">
      <svg
        class="logo"
        width="64"
        height="64"
        viewBox="0 0 40 40"
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="17"
          fill="none"
          stroke="#9b5cff"
          stroke-width="2"
        />
        <circle
          cx="20"
          cy="20"
          r="10"
          fill="none"
          stroke="#00d9ff"
          stroke-width="2"
          stroke-dasharray="40 23"
        />
        <circle cx="20" cy="20" r="3" fill="#00d9ff" />
      </svg>

      <p class="module">// SAS D'ACCÈS · VAISSEAU SHONSU</p>
      <h1>Identification du pilote</h1>

      {#if DEMO_MODE}
        <p class="demo-text">
          Version de démonstration : les données sont fictives et restent dans
          ton navigateur.
        </p>
        <button type="button" class="demo-btn" onclick={enterDemo}>
          ENTRER EN MODE DÉMO
        </button>
      {:else}
        <form onsubmit={handleSubmit}>
          <label>
            E-MAIL
            <input
              type="email"
              autocomplete="username"
              required
              bind:value={email}
            />
          </label>

          <label>
            MOT DE PASSE
            <input
              type="password"
              autocomplete="current-password"
              required
              bind:value={password}
            />
          </label>

          {#if error}
            <p class="error" role="alert">{error}</p>
          {/if}

          <button type="submit" disabled={loading}>
            {loading ? "CONNEXION EN COURS..." : "INITIER LA CONNEXION"}
          </button>
        </form>
      {/if}
    </div>
  </section>
</main>

<style>
  .airlock {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  /* Même bordure d'énergie que les instruments de bord */
  .energy {
    position: relative;
    overflow: hidden;
    width: min(440px, 100%);
    padding: 2px;
    clip-path: polygon(
      0 0,
      calc(100% - 28px) 0,
      100% 28px,
      100% 100%,
      28px 100%,
      0 calc(100% - 28px)
    );
  }

  .demo-text {
    margin: 0 0 20px;
    font-size: 14px;
    color: var(--text-muted);
  }

  .demo-btn {
    width: 100%;
  }

  .energy::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 200%;
    aspect-ratio: 1;
    translate: -50% -50%;
    background: conic-gradient(
      from 0deg,
      transparent 0 62%,
      #00d9ff 78%,
      #9b5cff 88%,
      transparent 100%
    );
    animation: spin 6s linear infinite;
  }

  .energy-in {
    position: relative;
    padding: 36px 32px;
    background: rgba(10, 14, 36, 0.95);
    clip-path: polygon(
      0 0,
      calc(100% - 27px) 0,
      100% 27px,
      100% 100%,
      27px 100%,
      0 calc(100% - 27px)
    );
    text-align: center;
  }

  .logo {
    filter: drop-shadow(0 0 10px #00d9ff);
  }

  .module {
    margin: 16px 0 6px;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 3px;
    color: var(--text-muted);
  }

  h1 {
    margin: 0 0 28px;
    font-family: var(--font-title);
    font-size: 22px;
    letter-spacing: 1px;
    color: var(--text-primary);
    text-shadow: 0 0 14px rgba(244, 246, 251, 0.6);
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 16px;
    text-align: left;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 2px;
    color: var(--text-muted);
  }

  input {
    min-height: 46px;
    padding: 0 14px;
    background: rgba(20, 24, 52, 0.9);
    border: 1px solid rgba(0, 217, 255, 0.3);
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 15px;
  }

  input:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: inset 0 0 14px rgba(0, 217, 255, 0.15);
  }

  .error {
    margin: 0;
    padding: 10px 12px;
    border: 1px solid rgba(255, 92, 122, 0.5);
    background: rgba(255, 92, 122, 0.1);
    color: #ff8fa3;
    font-family: var(--font-mono);
    font-size: 13px;
  }

  button {
    margin-top: 8px;
    min-height: 48px;
    border: 0;
    background: var(--accent);
    color: var(--bg);
    font-family: var(--font-title);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
    cursor: pointer;
    clip-path: polygon(
      0 0,
      calc(100% - 12px) 0,
      100% 12px,
      100% 100%,
      12px 100%,
      0 calc(100% - 12px)
    );
  }

  button:hover {
    background: #7aeaff;
  }

  button:disabled {
    opacity: 0.6;
    cursor: wait;
  }

  @keyframes spin {
    to {
      rotate: 360deg;
    }
  }
</style>
