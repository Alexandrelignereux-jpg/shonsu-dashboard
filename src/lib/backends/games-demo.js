/** @typedef {import("../games.svelte.js").Game} Game */

const KEY = "shonsu-demo-games";

/** @type {Game[]} */
const DEFAULT_GAMES = [
    { id: "1", name: "Nebula Tactics", platform: "Steam", launchUrl: "", cover: "", status: "En cours" },
    { id: "2", name: "Orbital Racer", platform: "Epic", launchUrl: "", cover: "", status: "Terminé" },
    { id: "3", name: "Star Miner", platform: "Autre", launchUrl: "", cover: "", status: "À faire" },
    { id: "4", name: "Void Explorer", platform: "Steam", launchUrl: "", cover: "", status: "Envie" },
];

/** @returns {Game[]} */
function read() {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : DEFAULT_GAMES;
}

/** @param {Game[]} games */
function write(games) {
    localStorage.setItem(KEY, JSON.stringify(games));
}

export async function list() {
    return read();
}

/** @param {FormData} formData */
export async function create(formData) {
    /** @type {Game} */
    const game = {
        id: crypto.randomUUID(),
        name: String(formData.get("name") ?? ""),
        platform: String(formData.get("platform") ?? "Autre"),
        launchUrl: String(formData.get("launch_url") ?? ""),
        cover: "", // en démo, on ne garde pas les images envoyées
        status: String(formData.get("status") ?? "À faire"),
    };
    write([...read(), game]);
    return game;
}

/** @param {string} id
 * @param {string} status */
export async function setStatus(id, status) {
    write(read().map((game) => (game.id === id ? { ...game, status: status } : game)));
}