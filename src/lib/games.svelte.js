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

// Les listes de choix (les mêmes que dans PocketBase)
export const PLATFORMS = ["Steam", "Epic", "Battle.net", "Ubisoft", "Autre"];
export const STATUSES = ["En cours", "Terminé", "À faire", "Envie"];

/** @type {{ games: Game[], loading: boolean, error: string }} */
export const gameStore = $state({
    games: [],
    loading: true,
    error: "",
});

/** Transforme un enregistrement PocketBase en jeu pour notre appli
 * @param {import("pocketbase").RecordModel} record
 * @returns {Game} */
function toGame(record) {
    return {
        id: record.id,
        name: record.name,
        platform: record.platform,
        launchUrl: record.launch_url,
        cover: record.cover ? pb.files.getURL(record, record.cover) : "",
        status: record.status,
    };
}

export async function loadGames() {
    try {
        const records = await pb.collection("games").getFullList({ sort: "name" });
        gameStore.games = records.map(toGame);
        gameStore.error = "";
    } catch (error) {
        console.error(error);
        gameStore.error = "Impossible de charger la bibliothèque.";
    } finally {
        gameStore.loading = false;
    }
}

/** Ajoute un jeu à partir des données du formulaire (fichier compris)
 * @param {FormData} formData */
export async function addGame(formData) {
    // Pas de jaquette choisie ? On retire le champ vide pour ne pas gêner PocketBase
    const cover = formData.get("cover");
    if (cover instanceof File && cover.size === 0) {
        formData.delete("cover");
    }

    const record = await pb.collection("games").create(formData);
    gameStore.games.push(toGame(record));
}

/** Change le statut d'un jeu
 * @param {string} id
 * @param {string} status */
export async function updateStatus(id, status) {
    await pb.collection("games").update(id, { status: status });

    const game = gameStore.games.find((game) => game.id === id);
    if (game) game.status = status;
}