<script>
    import { Trash2 } from "lucide-svelte";

    // 1. Au démarrage, on regarde si des tâches ont déjà été sauvegardées
    const saved = localStorage.getItem("shonsu-tasks");

    // 2. S'il y en a, on les reprend. Sinon, on part des tâches d'exemple.
    let tasks = $state(
        saved
            ? JSON.parse(saved)
            : [
                  { id: 1, text: "Nettoyer le dashboard", done: true },
                  { id: 2, text: "Créer la page Tâches", done: false },
              ],
    );

    // 3. À chaque changement de "tasks", on sauvegarde la liste
    $effect(() => {
        localStorage.setItem("shonsu-tasks", JSON.stringify(tasks));
    });

    let newTask = $state("");

    // $derived = une valeur calculée à partir d'autres.
    // Elle se recalcule toute seule quand "tasks" change.
    let remaining = $derived(tasks.filter((task) => !task.done).length);

    /** @param {SubmitEvent} event */
    function addTask(event) {
        event.preventDefault();

        const text = newTask.trim();
        if (text === "") return;

        tasks.push({ id: Date.now(), text: text, done: false });
        newTask = "";
    }

    /** @param {number} id */
    function deleteTask(id) {
        // filter garde toutes les tâches SAUF celle qui a cet id
        tasks = tasks.filter((task) => task.id !== id);
    }
</script>

<section class="page">
    <h1>Mes tâches</h1>
    <p class="counter">{remaining} tâche(s) restante(s)</p>

    <form class="add-task" onsubmit={addTask}>
        <input
            type="text"
            placeholder="Nouvelle tâche..."
            bind:value={newTask}
        />
        <button type="submit">Ajouter</button>
    </form>

    <ul class="task-list">
        {#each tasks as task (task.id)}
            <li class:done={task.done}>
                <label>
                    <input type="checkbox" bind:checked={task.done} />
                    <span>{task.text}</span>
                </label>

                <button
                    type="button"
                    class="delete"
                    aria-label="Supprimer la tâche"
                    onclick={() => deleteTask(task.id)}
                >
                    <Trash2 size={18} />
                </button>
            </li>
        {/each}
    </ul>
</section>

<style>
    .page {
        margin-top: 30px;
    }

    h1 {
        color: var(--text-primary);
        margin-bottom: 5px;
    }

    .counter {
        color: var(--accent);
        margin-top: 0;
    }

    .add-task {
        display: flex;
        gap: 10px;
        margin: 20px 0;
    }

    .add-task input {
        flex: 1;
        padding: 12px 15px;
        background: var(--glass);
        border: 1px solid var(--border);
        border-radius: 10px;
        color: var(--text-primary);
        font: inherit;
    }

    .add-task input:focus {
        outline: none;
        border-color: var(--accent);
        box-shadow: 0 0 10px rgba(0, 217, 255, 0.2);
    }

    .add-task button {
        padding: 12px 20px;
        background: var(--accent);
        border: none;
        border-radius: 10px;
        color: var(--bg);
        font: inherit;
        font-weight: bold;
        cursor: pointer;
    }

    .task-list {
        list-style: none;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .task-list li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px;
        background: var(--glass);
        border: 1px solid var(--border);
        border-radius: 10px;
    }

    label {
        display: flex;
        align-items: center;
        gap: 12px;
        cursor: pointer;
    }

    input[type="checkbox"] {
        width: 18px;
        height: 18px;
        accent-color: var(--accent);
        cursor: pointer;
    }

    /* Une tâche faite : texte barré et plus discret */
    li.done span {
        text-decoration: line-through;
        opacity: 0.5;
    }

    .delete {
        background: transparent;
        border: none;
        color: var(--text);
        cursor: pointer;
        padding: 5px;
        border-radius: 6px;
    }

    .delete:hover {
        color: #ff5c7a;
        background: rgba(255, 92, 122, 0.1);
    }
</style>
