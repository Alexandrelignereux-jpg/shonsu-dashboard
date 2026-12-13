const STORAGE_KEY = "shonsu-tasks";
/**
 * Description d'une tâche
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} text
 * @property {boolean} done
 */

// Au démarrage : on reprend les tâches sauvegardées, ou les tâches d'exemple
const saved = localStorage.getItem(STORAGE_KEY);

// L'état partagé. On met la liste DANS un objet pour que Svelte
// puisse suivre ses changements depuis n'importe quel composant.
/** @type {{ tasks: Task[] }} */
export const taskStore = $state({
    tasks: saved
        ? JSON.parse(saved)
        : [
              { id: 1, text: "Nettoyer le dashboard", done: true },
              { id: 2, text: "Créer la page Tâches", done: false },
          ],
});

// Sauvegarde dans le navigateur (utilisée par chaque fonction ci-dessous)
function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(taskStore.tasks));
}

/** @param {string} text */
export function addTask(text) {
    taskStore.tasks.push({ id: Date.now(), text: text, done: false });
    save();
}

/** @param {number} id */
export function toggleTask(id) {
    const task = taskStore.tasks.find((task) => task.id === id);
    if (task) {
        task.done = !task.done; // inverse : faite ↔ pas faite
        save();
    }
}

/** @param {number} id */
export function deleteTask(id) {
    taskStore.tasks = taskStore.tasks.filter((task) => task.id !== id);
    save();
}

// Le nombre de tâches pas encore faites
export function remainingCount() {
    return taskStore.tasks.filter((task) => !task.done).length;
}