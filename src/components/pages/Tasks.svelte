<script>
    // La liste des tâches. $state = Svelte met l'affichage à jour quand elle change.
    let tasks = $state([
        { id: 1, text: "Nettoyer le dashboard", done: true },
        { id: 2, text: "Créer la page Tâches", done: false },
    ]);

    // Le texte tapé dans le champ, relié à l'input avec bind:value
    let newTask = $state("");

    /** @param {SubmitEvent} event */
    function addTask(event) {
        event.preventDefault(); // empêche le formulaire de recharger la page

        const text = newTask.trim(); // enlève les espaces au début et à la fin
        if (text === "") return; // on n'ajoute pas une tâche vide

        tasks.push({ id: Date.now(), text: text, done: false });
        newTask = ""; // vide le champ
    }
</script>

<section class="page">
    <h1>Mes tâches</h1>

    <form class="add-task" onsubmit={addTask}>
        <input type="text" placeholder="Nouvelle tâche..." bind:value={newTask} />
        <button type="submit">Ajouter</button>
    </form>

    <ul class="task-list">
        {#each tasks as task (task.id)}
            <li>{task.text}</li>
        {/each}
    </ul>
</section>

<style>
    .page {
        margin-top: 30px;
    }

    h1 {
        color: var(--text-primary);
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
        padding: 15px;
        background: var(--glass);
        border: 1px solid var(--border);
        border-radius: 10px;
    }
</style>