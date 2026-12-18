import { pb } from "./pocketbase.js";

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

/** @type {{ games: Game[], loading: boolean, error: string }} */
export const gameStore = $state({
    games: [],
    loading: true,
    error: "",
});

export async function loadGames() {
    try {
        const records = await pb.collection("games").getFullList({ sort: "name" });

        gameStore.games = records.map((record) => ({
            id: record.id,
            name: record.name,
            platform: record.platform,
            launchUrl: record.launch_url,
            // PocketBase stocke le nom du fichier : on lui demande son adresse complète
            cover: record.cover ? pb.files.getURL(record, record.cover) : "",
            status: record.status,
        }));
        gameStore.error = "";
    } catch (error) {
        console.error(error);
        gameStore.error = "Impossible de charger la bibliothèque.";
    } finally {
        gameStore.loading = false;
    }
}