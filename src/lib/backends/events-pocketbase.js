import { pb } from "../pocketbase.js";

/** @typedef {import("../agenda.svelte.js").AgendaEvent} AgendaEvent */
/** @typedef {import("../agenda.svelte.js").NewEvent} NewEvent */

/** @param {import("pocketbase").RecordModel} record
 * @returns {AgendaEvent} */
function toEvent(record) {
    return {
        id: record.id,
        title: record.title,
        description: record.description,
        date: record.date,
        start: record.start,
        end: record.end,
        category: record.category,
    };
}

export async function list() {
    const records = await pb.collection("events").getFullList();
    return records.map(toEvent);
}

/** @param {NewEvent} data */
export async function create(data) {
    return toEvent(await pb.collection("events").create(data));
}

/** @param {string} id */
export async function remove(id) {
    await pb.collection("events").delete(id);
}