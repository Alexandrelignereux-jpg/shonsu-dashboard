import { pb } from "./pocketbase.js";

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
    loading: true, // vrai tant que les tâches ne sont pas arrivées
    error: "", // message à afficher si la base ne répond pas
});

// Récupère toutes les tâches depuis PocketBase
export async function loadTasks() {
    try {
        const records = await pb.collection("tasks").getFullList({ sort: "created" });

        // On ne garde que ce dont on a besoin
        taskStore.tasks = records.map((record) => ({
            id: record.id,
            text: record.text,
            done: record.done,
        }));
    } catch (error) {
        console.error(error);
        taskStore.error = "Impossible de contacter la base de données.";
    } finally {
        taskStore.loading = false; // dans tous les cas, le chargement est fini
    }
}

/** @param {string} text */
export async function addTask(text) {
    const record = await pb.collection("tasks").create({ text: text, done: false });
    taskStore.tasks.push({ id: record.id, text: record.text, done: record.done });
}

/** @param {string} id */
export async function toggleTask(id) {
    const task = taskStore.tasks.find((task) => task.id === id);
    if (!task) return;

    await pb.collection("tasks").update(id, { done: !task.done });
    task.done = !task.done; // on met à jour l'affichage une fois la base d'accord
}

/** @param {string} id */
export async function deleteTask(id) {
    await pb.collection("tasks").delete(id);
    taskStore.tasks = taskStore.tasks.filter((task) => task.id !== id);
}

// Le nombre de tâches pas encore faites (inchangé)
export function remainingCount() {
    return taskStore.tasks.filter((task) => !task.done).length;
}