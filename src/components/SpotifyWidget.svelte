<script>
  import { spotify, login, logout } from "../lib/spotify.svelte.js";
</script>

<section class="panel">
  <h2>Musique à bord</h2>

  {#if spotify.error}
    <p class="info">{spotify.error}</p>
  {/if}

  {#if spotify.connected}
    <p class="info ok">● Connecté à Spotify</p>
    <button type="button" class="link" onclick={logout}>Se déconnecter</button>
  {:else}
    <button type="button" class="connect" onclick={login}>CONNECTER SPOTIFY</button>
  {/if}
</section>

<style>
  .panel {
    padding: 24px;
    background: rgba(20, 24, 52, 0.7);
    backdrop-filter: blur(10px);
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
    box-shadow: inset 0 2px 0 rgba(30, 215, 96, 0.6); /* liseré vert Spotify */
  }

  h2 {
    margin: 0 0 16px;
    font-family: var(--font-title);
    font-weight: 500;
    font-size: 16px;
    color: var(--text-primary);
  }

  .info {
    margin: 0 0 12px;
    font-family: var(--font-mono);
    font-size: 13px;
  }

  .ok {
    color: #1ed760;
  }

  .connect {
    min-height: 44px;
    padding: 0 20px;
    border: 0;
    background: #1ed760;
    color: #060b1a;
    font-family: var(--font-title);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
    cursor: pointer;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
  }

  .link {
    border: 0;
    background: none;
    color: var(--text-muted);
    text-decoration: underline;
    cursor: pointer;
  }
</style>