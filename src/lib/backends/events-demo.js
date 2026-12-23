import { toDateKey } from "../dates.js";

/** @typedef {import("../agenda.svelte.js").AgendaEvent} AgendaEvent */
/** @typedef {import("../agenda.svelte.js").NewEvent} NewEvent */

const KEY = "shonsu-demo-events";

/** Une heure pile, décalée par rapport à maintenant
 * @param {number} offset */
function hourFromNow(offset) {
    const hour = new Date().getHours() + offset;
    if (hour < 0) return "00:00";
    if (hour > 23) return "23:59";
    return `${String(hour).padStart(2, "0")}:00`;
}

/** Démo : un rendez-vous passé, un en cours, un à venir, et un demain
 * @returns {AgendaEvent[]} */
function defaultEvents() {
    const today = toDateKey(new Date());
    const nextDay = new Date();
    nextDay.setDate(nextDay.getDate() + 1);
    const tomorrow = toDateKey(nextDay);

    return [
        { id: "1", date: today, start: hourFromNow(-2), end: hourFromNow(-1), title: "Briefing de l'équipage", description: "Point d'équipe du matin", category: "Perso" },
        { id: "2", date: today, start: hourFromNow(0), end: hourFromNow(1), title: "Révision des moteurs", description: "Session de maintenance", category: "Formation" },
        { id: "3", date: today, start: hourFromNow(2), end: hourFromNow(3), title: "Appel avec la base", description: "Rapport de fin de journée", category: "Perso" },
        { id: "4", date: tomorrow, start: "10:00", end: "11:00", title: "Visite médicale de l'équipage", description: "Infirmerie, pont 3", category: "Famille" },
    ];
}

// sessionStorage : comme localStorage, mais vidé quand on ferme l'onglet.
// Chaque visite de la démo repart donc avec des horaires à jour.
/** @returns {AgendaEvent[]} */
function read() {
    const saved = sessionStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : defaultEvents();
}

/** @param {AgendaEvent[]} events */
function write(events) {
    sessionStorage.setItem(KEY, JSON.stringify(events));
}

export async function list() {
    return read();
}

/** @param {NewEvent} data */
export async function create(data) {
    const event = { id: crypto.randomUUID(), ...data };
    write([...read(), event]);
    return event;
}

/** @param {string} id */
export async function remove(id) {
    write(read().filter((event) => event.id !== id));
}