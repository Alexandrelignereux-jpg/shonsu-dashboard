import { DEMO_MODE } from "./config.js";
import * as pocketbaseBackend from "./backends/tasks-pocketbase.js";
import * as demoBackend from "./backends/tasks-demo.js";

// L'interrupteur : on choisit où sont rangées les tâches
const backend = DEMO_MODE ? demoBackend : pocketbaseBackend;

/**
 * Description d'une tâche
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} text
 * @property {boolean} done
 */

/** @type {{ tasks: Task[], loading: boolean, error: string }} */
export const taskStore = $state({
    tasks: [],
    loading: true,
    error: "",
});

export async function loadTasks() {
    try {
        taskStore.tasks = await backend.list();
        taskStore.error = "";
    } catch (error) {
        console.error(error);
        taskStore.error = "Impossible de contacter la base de données.";
    } finally {
        taskStore.loading = false;
    }
}

/** @param {string} text */
export async function addTask(text) {
    const task = await backend.create(text);
    taskStore.tasks.push(task);
}

/** @param {string} id */
export async function toggleTask(id) {
    const task = taskStore.tasks.find((task) => task.id === id);
    if (!task) return;

    await backend.setDone(id, !task.done);
    task.done = !task.done;
}

/** @param {string} id */
export async function deleteTask(id) {
    await backend.remove(id);
    taskStore.tasks = taskStore.tasks.filter((task) => task.id !== id);
}

export function remainingCount() {
    return taskStore.tasks.filter((task) => !task.done).length;
}