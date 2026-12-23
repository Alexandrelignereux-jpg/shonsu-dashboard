/** Transforme "14:30" en minutes depuis minuit (870)
 * @param {string} time */
export function toMinutes(time) {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
}

/** Transforme une date en texte "2026-12-23"
 * @param {Date} date */
export function toDateKey(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0"); // janvier vaut 0
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

/** Transforme "2026-12-23" en "mer. 23 déc."
 * @param {string} dateKey */
export function formatDate(dateKey) {
    return new Date(`${dateKey}T00:00`).toLocaleDateString("fr-FR", {
        weekday: "short",
        day: "numeric",
        month: "short",
    });
}