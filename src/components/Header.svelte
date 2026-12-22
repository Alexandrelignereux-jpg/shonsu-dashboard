<script>
  import { Bell, LogOut } from "lucide-svelte";
  import { auth, signOut } from "../lib/auth.svelte.js";

  let notifications = $state(3);

  function clearNotifications() {
    notifications = 0;
  }
</script>

<!-- Ligne de statut du vaisseau -->
<p class="status-strip">
  <span class="ok">● SYSTÈMES NOMINAUX</span>
  <span>VAISSEAU SHONSU</span>
  <span>SECTEUR LANDAUL · 47.75°N 3.08°O</span>
  <span>CAP 047°</span>
</p>

<header>
  <div>
    <h1>Mon espace</h1>
    <p class="subtitle">Bienvenue sur ton Shonsu Dashboard</p>
  </div>

  <div class="actions">
    <div class="radar" role="img" aria-label="Radar actif"></div>

    <button
      type="button"
      class="round-btn"
      aria-label="Notifications ({notifications})"
      onclick={clearNotifications}
    >
      <Bell size={20} />
      {#if notifications > 0}
        <span class="badge">{notifications}</span>
      {/if}
    </button>

    <div class="profile">
      {#if auth.avatar}
        <img class="avatar" src={auth.avatar} alt="" />
      {:else}
        <span class="avatar">{auth.name ? auth.name.charAt(0) : "P"}</span>
      {/if}
      {auth.name || "Pilote"}
    </div>

    <button
      type="button"
      class="round-btn"
      aria-label="Se déconnecter"
      onclick={signOut}
    >
      <LogOut size={20} />
    </button>
  </div>
</header>

<style>
  .status-strip {
    margin: 0 0 16px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px 22px;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 3px;
    color: var(--text-muted);
  }

  .ok {
    color: var(--accent-green);
  }

  header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
  }

  h1 {
    margin: 0;
    font-family: var(--font-title);
    font-weight: 700;
    font-size: 26px;
    letter-spacing: 2px;
    color: var(--text-primary);
    text-shadow: 0 0 14px rgba(244, 246, 251, 0.6);
  }

  .subtitle {
    margin: 4px 0 0;
    font-size: 14px;
    color: var(--text-muted);
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  /* Le radar : des cercles concentriques + un balayage qui tourne */
  .radar {
    position: relative;
    overflow: hidden;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid rgba(93, 242, 168, 0.5);
    background: repeating-radial-gradient(
      circle,
      transparent 0 7px,
      rgba(93, 242, 168, 0.25) 7px 8px
    );
  }

  .radar::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      rgba(93, 242, 168, 0.55),
      transparent 25%
    );
    animation: spin 2.6s linear infinite;
  }

  /* Boutons ronds : notifications et déconnexion */
  .round-btn {
    position: relative;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(155, 92, 255, 0.4);
    border-radius: 50%;
    background: rgba(155, 92, 255, 0.1);
    color: #d5c2ff;
    cursor: pointer;
  }

  .round-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
  }

  .badge {
    position: absolute;
    top: -4px;
    right: -4px;
    min-width: 18px;
    height: 18px;
    border-radius: 9px;
    background: var(--accent);
    color: var(--bg);
    font-size: 11px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .profile {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 16px 6px 6px;
    border-radius: 999px;
    background: var(--glass);
    color: var(--text-primary);
  }

  .avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--accent-purple);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
  }
  
  img.avatar {
    object-fit: cover;
    border: 1px solid var(--accent);
    box-shadow: 0 0 10px rgba(0, 217, 255, 0.5);
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>
