import { DEMO_MODE } from "./config.js";
import * as pocketbaseBackend from "./backends/games-pocketbase.js";
import * as demoBackend from "./backends/games-demo.js";

const backend = DEMO_MODE ? demoBackend : pocketbaseBackend;

/**
 * Description d'un jeu
 * @typedef {Object} Game
 * @property {string} id
 * @property {string} name
 * @property {string} platform
 * @property {string} launchUrl
 * @property {string} cover - adresse de l'image de la jaquette
 * @property {string} status
 */

export const PLATFORMS = ["Steam", "Epic", "Battle.net", "Ubisoft", "Autre"];
export const STATUSES = ["En cours", "Terminé", "À faire", "Envie"];

/** @type {{ games: Game[], loading: boolean, error: string }} */
export const gameStore = $state({
    games: [],
    loading: true,
    error: "",
});

export async function loadGames() {
    try {
        gameStore.games = await backend.list();
        gameStore.error = "";
    } catch (error) {
        console.error(error);
        gameStore.error = "Impossible de charger la bibliothèque.";
    } finally {
        gameStore.loading = false;
    }
}

/** @param {FormData} formData */
export async function addGame(formData) {
    const game = await backend.create(formData);
    gameStore.games.push(game);
}

/** @param {string} id
 * @param {string} status */
export async function updateStatus(id, status) {
    await backend.setStatus(id, status);
    const game = gameStore.games.find((game) => game.id === id);
    if (game) game.status = status;
}