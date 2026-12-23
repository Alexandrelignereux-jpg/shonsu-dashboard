import { DEMO_MODE } from "./config.js";
import * as pocketbaseBackend from "./backends/events-pocketbase.js";
import * as demoBackend from "./backends/events-demo.js";
import * as googleBackend from "./backends/events-google.js";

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

/**
 * Un rendez-vous enregistré. Ceux de Google ont source: "google".
 * @typedef {NewEvent & { id: string, source?: string, allDay?: boolean }} AgendaEvent
 */

// La même liste que dans PocketBase
export const CATEGORIES = ["Perso", "Formation", "Famille"];

/** @type {{ events: AgendaEvent[], loading: boolean, error: string, warning: string }} */
export const agendaStore = $state({
    events: [],
    loading: true,
    error: "",
    warning: "", // Google ne répond pas, mais le reste marche
});

/** Range les rendez-vous du plus proche au plus lointain
 * @param {AgendaEvent[]} events */
function sortEvents(events) {
    return events.toSorted((a, b) =>
        (a.date + a.start).localeCompare(b.date + b.start),
    );
}

/** @param {AgendaEvent} event */
const isGoogle = (event) => event.source === "google";

export async function loadEvents() {
    // 1. Nos rendez-vous. On garde ceux de Google déjà affichés en attendant.
    try {
        const own = await backend.list();
        agendaStore.events = sortEvents([
            ...own,
            ...agendaStore.events.filter(isGoogle),
        ]);
        agendaStore.error = "";
    } catch (error) {
        console.error(error);
        agendaStore.error = "Impossible de charger l'agenda.";
    } finally {
        agendaStore.loading = false;
    }

    // 2. Ceux de Google. S'ils ne répondent pas, l'agenda marche quand même.
    if (DEMO_MODE) return;
    try {
        const google = await googleBackend.list();
        agendaStore.events = sortEvents([
            ...agendaStore.events.filter((event) => !isGoogle(event)),
            ...google,
        ]);
        agendaStore.warning = "";
    } catch (error) {
        console.error(error);
        agendaStore.warning = "Agenda Google indisponible pour le moment.";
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