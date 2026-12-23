import { pb } from "../pocketbase.js";

/** @typedef {import("../tasks.svelte.js").Task} Task */

/** @returns {Promise<Task[]>} */
export async function list() {
    const records = await pb.collection("tasks").getFullList({ sort: "created" });
    return records.map((record) => ({ id: record.id, text: record.text, done: record.done }));
}

/** @param {string} text
 * @returns {Promise<Task>} */
export async function create(text) {
    const record = await pb.collection("tasks").create({ text: text, done: false });
    return { id: record.id, text: record.text, done: record.done };
}

/** @param {string} id
 * @param {boolean} done */
export async function setDone(id, done) {
    await pb.collection("tasks").update(id, { done: done });
}

/** @param {string} id */
export async function remove(id) {
    await pb.collection("tasks").delete(id);
}