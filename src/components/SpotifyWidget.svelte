<script>
    import { Play, Pause, SkipForward } from "lucide-svelte";
    import {
        spotify,
        login,
        logout,
        fetchNowPlaying,
        togglePlay,
        nextTrack,
    } from "../lib/spotify.svelte.js";

    // Tant qu'on est connecté, on demande le morceau en cours toutes les 5 secondes
    $effect(() => {
        if (!spotify.connected) return;

        fetchNowPlaying();
        const timer = setInterval(fetchNowPlaying, 5000);
        return () => clearInterval(timer);
    });

    // Avancement du morceau, en %
    let progressPercent = $derived(
        spotify.track
            ? (spotify.track.progress / spotify.track.duration) * 100
            : 0,
    );
</script>

<section class="panel">
    <h2>Musique à bord</h2>

    {#if !spotify.connected}
        {#if spotify.error}
            <p class="info">{spotify.error}</p>
        {/if}
        <button type="button" class="connect" onclick={login}>
            CONNECTER SPOTIFY
        </button>
    {:else if spotify.track}
        <div class="player">
            <!-- La pochette dans un hublot -->
            <div class="porthole" class:playing={spotify.track.isPlaying}>
                {#if spotify.track.image}
                    <img
                        src={spotify.track.image}
                        alt="Pochette de {spotify.track.title}"
                    />
                {:else}
                    <div class="disc" aria-hidden="true"></div>
                {/if}
            </div>

            <div class="infos">
                <p class="title">{spotify.track.title}</p>
                <p class="artist">{spotify.track.artist}</p>

                <div class="progress" aria-hidden="true">
                    <div class="bar" style="width: {progressPercent}%"></div>
                </div>

                <div class="controls">
                    <button
                        type="button"
                        class="ctrl"
                        aria-label={spotify.track.isPlaying
                            ? "Mettre en pause"
                            : "Lancer la lecture"}
                        onclick={togglePlay}
                    >
                        {#if spotify.track.isPlaying}
                            <Pause size={18} />
                        {:else}
                            <Play size={18} />
                        {/if}
                    </button>
                    <button
                        type="button"
                        class="ctrl"
                        aria-label="Morceau suivant"
                        onclick={nextTrack}
                    >
                        <SkipForward size={18} />
                    </button>
                </div>
            </div>
        </div>
        <button type="button" class="link" onclick={logout}>
            Se déconnecter
        </button>
    {:else}
        <p class="info">SILENCE RADIO · aucune musique en cours</p>
        <button type="button" class="link" onclick={logout}>
            Se déconnecter
        </button>
    {/if}
</section>

<style>
    .panel {
        padding: 24px;
        background: rgba(20, 24, 52, 0.7);
        backdrop-filter: blur(10px);
        clip-path: polygon(
            0 0,
            calc(100% - 20px) 0,
            100% 20px,
            100% 100%,
            20px 100%,
            0 calc(100% - 20px)
        );
        box-shadow: inset 0 2px 0 rgba(30, 215, 96, 0.6);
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
        letter-spacing: 1px;
        color: var(--text-muted);
    }

    .player {
        display: flex;
        align-items: center;
        gap: 20px;
    }

    /* --- Le hublot --- */
    .porthole {
        position: relative;
        flex: none;
        width: 96px;
        height: 96px;
        border-radius: 50%;
        border: 2px solid #1ed760;
        box-shadow: 0 0 18px rgba(30, 215, 96, 0.45);
    }

    /* Anneau pointillé autour du hublot */
    .porthole::after {
        content: "";
        position: absolute;
        inset: -8px;
        border-radius: 50%;
        border: 1px dashed rgba(30, 215, 96, 0.5);
        animation: spin 20s linear infinite;
    }

    .porthole img,
    .disc {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
        animation: spin 12s linear infinite;
        animation-play-state: paused;
    }

    .porthole.playing img,
    .porthole.playing .disc {
        animation-play-state: running;
    }

    .disc {
        background: radial-gradient(
                circle,
                #1ed760 0 18%,
                #0a0a0a 19% 22%,
                transparent 23%
            ),
            repeating-radial-gradient(circle, #111 0 2px, #1c1c1c 2px 4px);
    }
    /* --- Infos du morceau --- */
    .infos {
        flex: 1;
        min-width: 0; /* permet de couper les titres trop longs */
    }

    .title,
    .artist {
        margin: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis; /* ajoute "..." si le texte est trop long */
    }

    .title {
        font-weight: 600;
        color: var(--text-primary);
    }

    .artist {
        margin-top: 2px;
        font-size: 13px;
        color: var(--text-muted);
    }

    .progress {
        height: 4px;
        margin: 12px 0;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.1);
    }

    .bar {
        height: 4px;
        border-radius: 2px;
        background: #1ed760;
        box-shadow: 0 0 8px #1ed760;
        transition: width 0.5s linear;
    }

    .controls {
        display: flex;
        gap: 10px;
    }

    .ctrl {
        width: 44px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid rgba(30, 215, 96, 0.5);
        border-radius: 50%;
        background: rgba(30, 215, 96, 0.1);
        color: #1ed760;
        cursor: pointer;
    }

    .ctrl:hover {
        background: #1ed760;
        color: #060b1a;
        box-shadow: 0 0 14px rgba(30, 215, 96, 0.6);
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
        clip-path: polygon(
            0 0,
            calc(100% - 12px) 0,
            100% 12px,
            100% 100%,
            12px 100%,
            0 calc(100% - 12px)
        );
    }

    .link {
        margin-top: 14px;
        padding: 0;
        border: 0;
        background: none;
        color: var(--text-muted);
        font-size: 12px;
        text-decoration: underline;
        cursor: pointer;
    }

    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }
</style>
