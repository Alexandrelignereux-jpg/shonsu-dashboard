import { DEMO_MODE } from "./config.js";

// Morceaux fictifs pour la démo
/** @type {Track[]} */
const DEMO_TRACKS = [
    { title: "Orbite basse", artist: "Les Pilotes Fantômes", image: "", isPlaying: true, progress: 72000, duration: 214000 },
    { title: "Néons sur Mars", artist: "Station Delta", image: "", isPlaying: true, progress: 40000, duration: 187000 },
    { title: "Saut hyperespace", artist: "Équipage 47", image: "", isPlaying: true, progress: 95000, duration: 241000 },
];
let demoIndex = 0;


const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
// Spotify nous renvoie à l'adresse d'où l'on vient (PC ou téléphone)
const REDIRECT_URI = `${window.location.origin}/callback`;
const SCOPES = "user-read-currently-playing user-read-playback-state user-modify-playback-state";

// L'état Spotify, partagé avec les composants
/**
 * @typedef {Object} Track
 * @property {string} title
 * @property {string} artist
 * @property {string} image
 * @property {boolean} isPlaying
 * @property {number} progress
 * @property {number} duration
 */

// L'état Spotify, partagé avec les composants
/** @type {{ connected: boolean, error: string, track: Track | null }} */
export const spotify = $state({
    connected: false,
    error: "",
    track: null, // le morceau en cours (null = rien ne joue)
});

// ---------- Outils pour PKCE ----------

/** Crée un texte aléatoire (le code secret)
 * @param {number} length */
function randomString(length) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const values = crypto.getRandomValues(new Uint8Array(length));
    return Array.from(values, (value) => chars[value % chars.length]).join("");
}

/** Calcule l'empreinte du code secret (SHA-256, au format demandé par Spotify)
 * @param {string} text */
async function createChallenge(text) {
    const data = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest("SHA-256", data);
    return btoa(String.fromCharCode(...new Uint8Array(hash)))
        .replace(/=/g, "")
        .replace(/\+/g, "-")
        .replace(/\//g, "_");
}

// ---------- Jetons ----------

/** Demande un jeton à Spotify et l'enregistre
 * @param {Record<string, string>} body */
async function requestToken(body) {
    const response = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(body),
    });
    if (!response.ok) {
        throw new Error("Échec de la connexion à Spotify", { cause: response.status });
    }

    const data = await response.json();
    localStorage.setItem("spotify-access", data.access_token);
    if (data.refresh_token) {
        localStorage.setItem("spotify-refresh", data.refresh_token);
    }
    // On note l'heure d'expiration (maintenant + durée de validité)
    localStorage.setItem("spotify-expires", String(Date.now() + data.expires_in * 1000));
}

// Le renouvellement en cours, pour ne jamais en lancer deux à la fois
/** @type {Promise<void> | null} */
let refreshing = null;

// Donne un jeton valide, en le renouvelant s'il expire bientôt
export async function getAccessToken() {
    const token = localStorage.getItem("spotify-access");
    if (!token) return null;

    const expires = Number(localStorage.getItem("spotify-expires"));
    if (Date.now() < expires - 60000) return token; // encore valable plus d'une minute

    refreshing ??= requestToken({
        client_id: CLIENT_ID,
        grant_type: "refresh_token",
        refresh_token: localStorage.getItem("spotify-refresh") ?? "",
    }).finally(() => {
        refreshing = null;
    });

    try {
        await refreshing;
        return localStorage.getItem("spotify-access");
    } catch (error) {
        console.error(error);
        // 400 : Spotify refuse vraiment le jeton, il faut se reconnecter.
        // Sinon (coupure réseau...), on réessaiera dans quelques secondes.
        if (error instanceof Error && error.cause === 400) logout();
        return null;
    }
}

// ---------- Connexion / déconnexion ----------

// 1. Envoie l'utilisateur sur la page de connexion de Spotify
export async function login() {
    const verifier = randomString(64);
    localStorage.setItem("spotify-verifier", verifier);

    const params = new URLSearchParams({
        client_id: CLIENT_ID,
        response_type: "code",
        redirect_uri: REDIRECT_URI,
        scope: SCOPES,
        code_challenge_method: "S256",
        code_challenge: await createChallenge(verifier),
    });

    window.location.href = "https://accounts.spotify.com/authorize?" + params;
}

// 2. Au retour de Spotify (/callback), échange le code contre un jeton
export async function initSpotify() {
    if (DEMO_MODE) { spotify.connected = true; spotify.track = DEMO_TRACKS[0]; return; }
    try {
        if (window.location.pathname === "/callback") {
            const code = new URLSearchParams(window.location.search).get("code");

            if (code) {
                await requestToken({
                    client_id: CLIENT_ID,
                    grant_type: "authorization_code",
                    code: code,
                    redirect_uri: REDIRECT_URI,
                    code_verifier: localStorage.getItem("spotify-verifier") ?? "",
                });
                localStorage.removeItem("spotify-verifier");
            }

            // On nettoie l'adresse : retour à "/" sans le code
            window.history.replaceState({}, "", "/");
        }

        spotify.connected = localStorage.getItem("spotify-access") !== null;
    } catch (error) {
        console.error(error);
        spotify.error = "Connexion à Spotify impossible.";
    }
}

export function logout() {
    localStorage.removeItem("spotify-access");
    localStorage.removeItem("spotify-refresh");
    localStorage.removeItem("spotify-expires");
    spotify.connected = false;
    spotify.track = null;
}

// ---------- Lecteur ----------

/** Appelle l'API Spotify avec le jeton d'accès
 * @param {string} path
 * @param {string} [method] */
async function spotifyApi(path, method = "GET") {
    const token = await getAccessToken();
    if (!token) return null;

    const response = await fetch("https://api.spotify.com/v1" + path, {
        method: method,
        headers: { Authorization: `Bearer ${token}` },
    });

    if (response.status === 401) {
        logout(); // jeton refusé : il faut se reconnecter
        return null;
    }
    return response;
}

// Récupère le morceau en cours
export async function fetchNowPlaying() {
    if (DEMO_MODE) return; // en démo, on garde le morceau fictif
    const response = await spotifyApi("/me/player/currently-playing");
    if (!response) return;

    // 204 = "pas de contenu" : rien ne joue en ce moment
    if (response.status === 204) {
        spotify.track = null;
        return;
    }
    if (!response.ok) return;

    /** @type {{
     *   is_playing: boolean,
     *   progress_ms: number,
     *   item: null | {
     *     name: string,
     *     duration_ms: number,
     *     artists: { name: string }[],
     *     album: { images: { url: string }[] }
     *   }
     * }} */
    const data = await response.json();

    if (!data.item) {
        spotify.track = null; // une pub ou un contenu inconnu
        return;
    }

    spotify.track = {
        title: data.item.name,
        artist: data.item.artists.map((artist) => artist.name).join(", "),
        image: data.item.album.images[0]?.url ?? "",
        isPlaying: data.is_playing,
        progress: data.progress_ms,
        duration: data.item.duration_ms,
    };
}

// Lecture / pause
export async function togglePlay() {
    if (DEMO_MODE) { if (spotify.track) spotify.track.isPlaying = !spotify.track.isPlaying; return; }
    if (!spotify.track) return;
    const action = spotify.track.isPlaying ? "/me/player/pause" : "/me/player/play";
    await spotifyApi(action, "PUT");
    setTimeout(fetchNowPlaying, 400); // on laisse Spotify réagir, puis on rafraîchit
}

// Morceau suivant
export async function nextTrack() {
    if (DEMO_MODE) { demoIndex = (demoIndex + 1) % DEMO_TRACKS.length; spotify.track = { ...DEMO_TRACKS[demoIndex] }; return; }
    await spotifyApi("/me/player/next", "POST");
    setTimeout(fetchNowPlaying, 600);
}