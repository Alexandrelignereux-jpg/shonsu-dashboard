<script>
  import { Play, Plus, X } from "lucide-svelte";
  import {
    gameStore,
    loadGames,
    addGame,
    updateStatus,
    PLATFORMS,
    STATUSES,
  } from "../../lib/games.svelte.js";
  import PageHeader from "../PageHeader.svelte";

  loadGames();

  let showForm = $state(false); // le formulaire est-il ouvert ?

  /** @param {SubmitEvent} event */
  async function handleSubmit(event) {
    event.preventDefault();

    // On garde le formulaire de côté avant le "await"
    const form = /** @type {HTMLFormElement} */ (event.currentTarget);

    // FormData récupère tous les champs du formulaire d'un coup, fichier compris
    await addGame(new FormData(form));

    form.reset(); // vide le formulaire
    showForm = false; // et le referme
  }
</script>

<section class="page">
  <p class="module">// MODULE 07 · HANGAR DE JEUX</p>
  <h1>Mes jeux vidéo</h1>

  <div class="toolbar">
    <p class="counter">
      <span class="cyan">{gameStore.games.length}</span> JEU(X) DANS LE HANGAR
    </p>
    <button type="button" class="toggle" onclick={() => (showForm = !showForm)}>
      {#if showForm}
        <X size={16} /> FERMER
      {:else}
        <Plus size={16} /> AJOUTER UN JEU
      {/if}
    </button>
  </div>

  {#if showForm}
    <form class="add-game" onsubmit={handleSubmit}>
      <label>
        Nom du jeu
        <input type="text" name="name" required />
      </label>

      <label>
        Plateforme
        <select name="platform">
          {#each PLATFORMS as platform (platform)}
            <option value={platform}>{platform}</option>
          {/each}
        </select>
      </label>

      <label>
        Statut
        <select name="status">
          {#each STATUSES as status (status)}
            <option value={status}>{status}</option>
          {/each}
        </select>
      </label>

      <label class="wide">
        Lien de lancement (facultatif)
        <input
          type="text"
          name="launch_url"
          placeholder="steam://rungameid/..."
        />
      </label>

      <label class="wide">
        Jaquette (facultatif)
        <input type="file" name="cover" accept="image/*" />
      </label>

      <button type="submit" class="submit">ENREGISTRER</button>
    </form>
  {/if}

  {#if gameStore.loading}
    <p class="empty">Ouverture du hangar...</p>
  {:else if gameStore.error}
    <p class="empty">{gameStore.error}</p>
  {:else if gameStore.games.length === 0}
    <p class="empty">Hangar vide. Ajoute ton premier jeu !</p>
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

            <select
              class="status-select"
              aria-label="Statut de {game.name}"
              value={game.status}
              onchange={(event) =>
                updateStatus(game.id, event.currentTarget.value)}
            >
              {#each STATUSES as status (status)}
                <option value={status}>{status}</option>
              {/each}
            </select>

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
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 24px;
  }

  .counter {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 13px;
    letter-spacing: 2px;
    color: var(--text-muted);
  }

  .cyan {
    color: var(--accent);
  }

  .toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 16px;
    border: 1px solid var(--accent);
    background: rgba(0, 217, 255, 0.08);
    color: var(--accent);
    font-family: var(--font-title);
    font-size: 12px;
    letter-spacing: 2px;
    cursor: pointer;
    clip-path: polygon(
      0 0,
      calc(100% - 10px) 0,
      100% 10px,
      100% 100%,
      10px 100%,
      0 calc(100% - 10px)
    );
  }

  .toggle:hover {
    background: rgba(0, 217, 255, 0.18);
  }

  /* --- Formulaire d'ajout --- */
  .add-game {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin-bottom: 28px;
    padding: 22px;
    background: rgba(10, 14, 36, 0.85);
    box-shadow: inset 0 2px 0 var(--accent);
    clip-path: polygon(
      0 0,
      calc(100% - 18px) 0,
      100% 18px,
      100% 100%,
      18px 100%,
      0 calc(100% - 18px)
    );
  }

  .add-game label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 1px;
    color: var(--text-muted);
  }

  .add-game .wide {
    grid-column: 1 / -1; /* prend toute la largeur */
  }

  .add-game input,
  .add-game select,
  .status-select {
    min-height: 40px;
    padding: 0 12px;
    background: rgba(20, 24, 52, 0.9);
    border: 1px solid rgba(0, 217, 255, 0.3);
    color: var(--text-primary);
    font-family: var(--font-main);
    font-size: 14px;
  }

  .add-game input[type="file"] {
    padding: 8px 12px;
  }

  .add-game input:focus,
  .add-game select:focus,
  .status-select:focus {
    outline: none;
    border-color: var(--accent);
  }

  .submit {
    grid-column: 1 / -1;
    min-height: 44px;
    border: 0;
    background: var(--accent);
    color: var(--bg);
    font-family: var(--font-title);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
    cursor: pointer;
  }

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
    clip-path: polygon(
      0 0,
      calc(100% - 18px) 0,
      100% 18px,
      100% 100%,
      18px 100%,
      0 calc(100% - 18px)
    );
    box-shadow: inset 0 2px 0 rgba(155, 92, 255, 0.6);
    transition:
      transform 0.25s,
      box-shadow 0.25s;
  }

  .card:hover {
    transform: translateY(-6px);
    box-shadow:
      inset 0 2px 0 var(--accent),
      inset 0 0 30px rgba(0, 217, 255, 0.15);
  }

  .cover {
    position: relative;
    aspect-ratio: 2 / 3; /* format des jaquettes Steam (600×900) */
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

  .badge[data-status="En cours"] {
    color: var(--accent);
    border-color: var(--accent);
  }
  .badge[data-status="Terminé"] {
    color: var(--accent-green);
    border-color: var(--accent-green);
  }
  .badge[data-status="À faire"] {
    color: #c9b0ff;
    border-color: var(--accent-purple);
  }
  .badge[data-status="Envie"] {
    color: #ffb347;
    border-color: #ffb347;
  }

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
    margin: 2px 0 12px;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 1px;
    color: var(--text-muted);
  }

  .status-select {
    width: 100%;
    margin-bottom: 10px;
    cursor: pointer;
  }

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
    clip-path: polygon(
      0 0,
      calc(100% - 10px) 0,
      100% 10px,
      100% 100%,
      10px 100%,
      0 calc(100% - 10px)
    );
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
