/** @typedef {import("../tasks.svelte.js").Task} Task */

const KEY = "shonsu-demo-tasks";

/** @type {Task[]} */
const DEFAULT_TASKS = [
    { id: "1", text: "Découvrir le Shonsu Dashboard", done: true },
    { id: "2", text: "Cocher une mission pour voir le cadran bouger", done: false },
    { id: "3", text: "Ajouter ta propre mission", done: false },
];

/** @returns {Task[]} */
function read() {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : DEFAULT_TASKS;
}

/** @param {Task[]} tasks */
function write(tasks) {
    localStorage.setItem(KEY, JSON.stringify(tasks));
}

export async function list() {
    return read();
}

/** @param {string} text */
export async function create(text) {
    const task = { id: crypto.randomUUID(), text: text, done: false };
    write([...read(), task]);
    return task;
}

/** @param {string} id
 * @param {boolean} done */
export async function setDone(id, done) {
    write(read().map((task) => (task.id === id ? { ...task, done: done } : task)));
}

/** @param {string} id */
export async function remove(id) {
    write(read().filter((task) => task.id !== id));
}