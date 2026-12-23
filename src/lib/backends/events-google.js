import { pb } from "../pocketbase.js";

/** @typedef {import("../agenda.svelte.js").AgendaEvent} AgendaEvent */

/** Demande à SHONSU CORE les rendez-vous de l'agenda Google (lecture seule)
 * @returns {Promise<AgendaEvent[]>} */
export async function list() {
    const response = await fetch("/api/calendar/events", {
        // Le jeton prouve à SHONSU CORE qu'on est bien connecté
        headers: { Authorization: pb.authStore.token },
    });
    if (!response.ok) throw new Error(`SHONSU CORE a répondu ${response.status}`);
    return response.json();
}