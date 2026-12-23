import { DEMO_MODE } from "./config.js";
import * as pocketbaseBackend from "./backends/events-pocketbase.js";
import * as demoBackend from "./backends/events-demo.js";

const backend = DEMO_MODE ? demoBackend : pocketbaseBackend;

/**
 * Un rendez-vous à créer (il n'a pas encore d'id)
 * @typedef {Object} NewEvent
 * @property {string} title
 * @property {string} description
 * @property {string} date - "2026-12-23"
 * @property {string} start - "14:30"
 * @property {string} end - "15:30"
 * @property {string} category
 */

/** @typedef {NewEvent & { id: string }} AgendaEvent */

// La même liste que dans PocketBase
export const CATEGORIES = ["Perso", "Formation", "Famille"];

/** @type {{ events: AgendaEvent[], loading: boolean, error: string }} */
export const agendaStore = $state({
    events: [],
    loading: true,
    error: "",
});

/** Range les rendez-vous du plus proche au plus lointain
 * @param {AgendaEvent[]} events */
function sortEvents(events) {
    return events.toSorted((a, b) =>
        (a.date + a.start).localeCompare(b.date + b.start),
    );
}

export async function loadEvents() {
    try {
        agendaStore.events = sortEvents(await backend.list());
        agendaStore.error = "";
    } catch (error) {
        console.error(error);
        agendaStore.error = "Impossible de charger l'agenda.";
    } finally {
        agendaStore.loading = false;
    }
}

/** @param {NewEvent} data */
export async function addEvent(data) {
    const event = await backend.create(data);
    agendaStore.events = sortEvents([...agendaStore.events, event]);
}

/** @param {string} id */
export async function deleteEvent(id) {
    await backend.remove(id);
    agendaStore.events = agendaStore.events.filter((event) => event.id !== id);
}