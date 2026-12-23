import ICAL from "ical.js";

const TIME_ZONE = "Europe/Paris";
const DAYS_AHEAD = 60; // on ne garde que les deux prochains mois
const DAY = 24 * 60 * 60 * 1000; // une journée en millisecondes

/** Date et heure à Paris : { date: "2026-12-23", time: "17:00" }
 * @param {Date} date */
function toParis(date) {
    // Le format suédois s'écrit "2026-12-23 17:00", pile ce qu'il nous faut
    const [day, time] = date
        .toLocaleString("sv-SE", {
            timeZone: TIME_ZONE,
            dateStyle: "short",
            timeStyle: "short",
        })
        .split(" ");
    return { date: day, time };
}

/** Ajoute des jours à une date "2026-12-23"
 * @param {string} dateKey
 * @param {number} days */
function addDays(dateKey, days) {
    return new Date(Date.parse(dateKey) + days * DAY).toISOString().slice(0, 10);
}

/** Découpe un rendez-vous en une ligne par jour (utile pour les vacances)
 * @param {string} id
 * @param {any} event
 * @param {any} startDate
 * @param {any} endDate */
function toDailyEvents(id, event, startDate, endDate) {
    const allDay = startDate.isDate;
    let start;
    let end;

    if (allDay) {
        // Google note la fin d'une journée entière au lendemain : on enlève un jour
        start = { date: startDate.toString(), time: "00:00" };
        end = { date: addDays(endDate.toString(), -1), time: "23:59" };
        if (end.date < start.date) end.date = start.date;
    } else {
        start = toParis(startDate.toJSDate());
        end = toParis(endDate.toJSDate());
        // Fini à minuit pile : le jour suivant ne compte pas
        if (end.time === "00:00" && end.date > start.date) {
            end = { date: addDays(end.date, -1), time: "23:59" };
        }
    }

    const days = [];
    for (let date = start.date; date <= end.date; date = addDays(date, 1)) {
        days.push({
            id: `google-${id}-${date}`,
            title: event.summary || "Sans titre",
            description: event.location || "",
            date: date,
            start: date === start.date ? start.time : "00:00",
            end: date === end.date ? end.time : "23:59",
            category: "Famille",
            source: "google",
            allDay: allDay,
        });
    }
    return days;
}

/** Transforme le texte iCal de Google en liste de rendez-vous
 * @param {string} text
 * @param {Date} [now] */
export function parseCalendar(text, now = new Date()) {
    const calendar = new ICAL.Component(ICAL.parse(text));
    const firstDay = toParis(now).date;
    const lastDay = addDays(firstDay, DAYS_AHEAD);
    const limit = new Date(now.getTime() + (DAYS_AHEAD + 1) * DAY);

    for (const zone of calendar.getAllSubcomponents("vtimezone")) {
        ICAL.TimezoneService.register(zone);
    }

    // Un rendez-vous répété peut avoir des exceptions (une date déplacée)
    const all = calendar
        .getAllSubcomponents("vevent")
        .filter((item) => item.getFirstPropertyValue("status") !== "CANCELLED")
        .map((item) => new ICAL.Event(item));
    const main = all.filter((event) => !event.isRecurrenceException());
    const exceptions = all.filter((event) => event.isRecurrenceException());

    const results = [];
    for (const event of main) {
        if (!event.isRecurring()) {
            results.push(
                ...toDailyEvents(event.uid, event, event.startDate, event.endDate),
            );
            continue;
        }

        exceptions
            .filter((exception) => exception.uid === event.uid)
            .forEach((exception) => event.relateException(exception));

        // On déroule les répétitions jusqu'à la limite des deux mois
        const iterator = event.iterator();
        let next = iterator.next();
        while (next && next.toJSDate() < limit) {
            const { item, startDate, endDate } = event.getOccurrenceDetails(next);
            results.push(
                ...toDailyEvents(`${event.uid}-${next}`, item, startDate, endDate),
            );
            next = iterator.next();
        }
    }

    return results
        .filter((event) => event.date >= firstDay && event.date <= lastDay)
        .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
}

/** Va chercher l'agenda chez Google */
export async function listCalendarEvents() {
    const url = process.env.GOOGLE_ICAL_URL;
    if (!url) throw new Error("GOOGLE_ICAL_URL manque dans server/.env");

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Google a répondu ${response.status}`);

    return parseCalendar(await response.text());
}