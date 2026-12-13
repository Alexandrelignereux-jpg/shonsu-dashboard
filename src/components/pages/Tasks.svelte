<script>
    import { Trash2 } from "lucide-svelte";
    import {
        taskStore,
        addTask,
        toggleTask,
        deleteTask,
        remainingCount,
    } from "../../lib/tasks.svelte.js";

    // Le texte du champ reste ici : il ne concerne que cette page
    let newTask = $state("");

    /** @param {SubmitEvent} event */
    function handleSubmit(event) {
        event.preventDefault();

        const text = newTask.trim();
        if (text === "") return;

        addTask(text);
        newTask = "";
    }
</script>

<section class="page">
    <h1>Mes tâches</h1>
    <p class="counter">{remainingCount()} tâche(s) restante(s)</p>

    <form class="add-task" onsubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Nouvelle tâche..."
            bind:value={newTask}
        />
        <button type="submit">Ajouter</button>
    </form>

    <ul class="task-list">
        {#each taskStore.tasks as task (task.id)}
            <li class:done={task.done}>
                <label>
                    <input type="checkbox" checked={task.done} onchange={() => toggleTask(task.id)} />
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
