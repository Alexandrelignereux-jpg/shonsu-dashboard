import { DEMO_MODE } from "./config.js";

/**
 * Un rendez-vous de l'agenda
 * @typedef {Object} AgendaEvent
 * @property {number} id
 * @property {string} start - "HH:MM"
 * @property {string} end - "HH:MM"
 * @property {string} title
 * @property {string} description
 */

/** Transforme "14:30" en minutes depuis minuit (870)
 * @param {string} time */
export function toMinutes(time) {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
}

/** Une heure pile, décalée de `offset` heures par rapport à maintenant ("15:00"…)
 * @param {number} offset */
function hourFromNow(offset) {
    const hour = Math.min(Math.max(new Date().getHours() + offset, 0), 23);
    return `${String(hour).padStart(2, "0")}:00`;
}

/** Démo : un rendez-vous passé, un en cours, un à venir, quelle que soit l'heure
 * @type {AgendaEvent[]} */
const demoEvents = [
    { id: 1, start: hourFromNow(-2), end: hourFromNow(-1), title: "Briefing de l'équipage", description: "Point d'équipe du matin" },
    { id: 2, start: hourFromNow(0), end: hourFromNow(1), title: "Révision des moteurs", description: "Session de maintenance" },
    { id: 3, start: hourFromNow(2), end: hourFromNow(3), title: "Appel avec la base", description: "Rapport de fin de journée" },
];

/** Version perso (en attendant de stocker l'agenda dans PocketBase)
 * @type {AgendaEvent[]} */
const personalEvents = [
    { id: 1, start: "14:30", end: "15:30", title: "Session de formation", description: "Apprentissage de Svelte 5" },
];

export const events = DEMO_MODE ? demoEvents : personalEvents;