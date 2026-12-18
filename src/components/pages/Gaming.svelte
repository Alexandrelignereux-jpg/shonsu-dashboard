<script>
  import { Play } from "lucide-svelte";
  import { gameStore, loadGames } from "../../lib/games.svelte.js";

  // On charge la bibliothèque à l'ouverture de la page
  loadGames();
</script>

<section class="page">
  <p class="module">// MODULE 07 · HANGAR DE JEUX</p>
  <h1>Mes jeux vidéo</h1>
  <p class="counter">
    <span class="cyan">{gameStore.games.length}</span> JEU(X) DANS LE HANGAR
  </p>

  {#if gameStore.loading}
    <p class="empty">Ouverture du hangar...</p>
  {:else if gameStore.error}
    <p class="empty">{gameStore.error}</p>
  {:else if gameStore.games.length === 0}
    <p class="empty">Hangar vide. Ajoute tes jeux dans PocketBase !</p>
  {:else}
    <ul class="library">
      {#each gameStore.games as game (game.id)}
        <li class="card">
          <div class="cover">
            {#if game.cover}
              <img src={game.cover} alt="Jaquette de {game.name}" />
            {:else}
              <div class="no-cover">{game.name}</div>
            {/if}
            <span class="badge" data-status={game.status}>{game.status}</span>
          </div>

          <div class="body">
            <h2>{game.name}</h2>
            <p class="platform">{game.platform}</p>

            {#if game.launchUrl}
              <a class="play" href={game.launchUrl}>
                <Play size={16} /> JOUER
              </a>
            {:else}
              <span class="play disabled">NON INSTALLÉ</span>
            {/if}
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<style>
  .module {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 3px;
    color: var(--text-muted);
  }

  h1 {
    margin: 6px 0 4px;
    font-family: var(--font-title);
    font-size: 28px;
    letter-spacing: 2px;
    color: var(--text-primary);
    text-shadow: 0 0 14px rgba(244, 246, 251, 0.6);
  }

  .counter {
    margin: 0 0 24px;
    font-family: var(--font-mono);
    font-size: 13px;
    letter-spacing: 2px;
    color: var(--text-muted);
  }

  .cyan { color: var(--accent); }

  /* --- La grille des jeux --- */
  .library {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
  }

  .card {
    background: rgba(20, 24, 52, 0.7);
    backdrop-filter: blur(10px);
    clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px));
    box-shadow: inset 0 2px 0 rgba(155, 92, 255, 0.6);
    transition: transform 0.25s, box-shadow 0.25s;
  }

  /* Au survol, la carte se soulève et s'allume */
  .card:hover {
    transform: translateY(-6px);
    box-shadow: inset 0 2px 0 var(--accent), inset 0 0 30px rgba(0, 217, 255, 0.15);
  }

  .cover {
    position: relative;
    aspect-ratio: 3 / 4; /* format d'une jaquette */
    overflow: hidden;
  }

  .cover img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s;
  }

  .card:hover .cover img {
    transform: scale(1.06);
  }

  .no-cover {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    text-align: center;
    font-family: var(--font-title);
    color: var(--text-muted);
    background: rgba(155, 92, 255, 0.12);
  }

  /* --- Badge de statut (couleur selon data-status) --- */
  .badge {
    position: absolute;
    top: 10px;
    left: 10px;
    padding: 4px 10px;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 1px;
    background: rgba(6, 11, 26, 0.85);
    border: 1px solid;
  }

  .badge[data-status="En cours"] { color: var(--accent); border-color: var(--accent); }
  .badge[data-status="Terminé"] { color: var(--accent-green); border-color: var(--accent-green); }
  .badge[data-status="À faire"] { color: #c9b0ff; border-color: var(--accent-purple); }
  .badge[data-status="Envie"] { color: #ffb347; border-color: #ffb347; }

  .body {
    padding: 14px 16px 18px;
  }

  h2 {
    margin: 0;
    font-size: 16px;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .platform {
    margin: 2px 0 14px;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 1px;
    color: var(--text-muted);
  }

  /* --- Bouton Jouer --- */
  .play {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 40px;
    background: var(--accent);
    color: var(--bg);
    font-family: var(--font-title);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
    text-decoration: none;
    clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
    transition: background 0.2s;
  }

  .play:hover {
    background: #7aeaff;
  }

  .play.disabled {
    background: rgba(139, 149, 184, 0.15);
    color: var(--text-muted);
  }

  .empty {
    padding: 24px;
    text-align: center;
    font-family: var(--font-mono);
    color: var(--text-muted);
    border: 1px dashed rgba(155, 92, 255, 0.4);
  }
</style>