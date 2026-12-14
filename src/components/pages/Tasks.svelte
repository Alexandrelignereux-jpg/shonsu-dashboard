<script>
  import { Trash2 } from "lucide-svelte";
  import {
    taskStore,
    addTask,
    toggleTask,
    deleteTask,
    remainingCount,
  } from "../../lib/tasks.svelte.js";

  let newTask = $state("");

  // Nombre de tâches terminées = total - restantes
  let doneCount = $derived(taskStore.tasks.length - remainingCount());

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
  <p class="module">// MODULE 03 · GESTION DES MISSIONS</p>
  <h1>Mes tâches</h1>
  <p class="counter">
    <span class="cyan">{remainingCount()}</span> RESTANTE(S)
    <span class="sep">·</span>
    <span class="green">{doneCount}</span> TERMINÉE(S)
  </p>

  <form class="add-task" onsubmit={handleSubmit}>
    <label class="field">
      <span class="prompt" aria-hidden="true">›</span>
      <input
        type="text"
        placeholder="Nouvelle mission..."
        aria-label="Nouvelle tâche"
        bind:value={newTask}
      />
    </label>
    <button type="submit">AJOUTER</button>
  </form>

  {#if taskStore.tasks.length === 0}
    <p class="empty">Aucune mission à bord. Ajoute ta première tâche !</p>
  {:else}
    <ul class="task-list">
      {#each taskStore.tasks as task (task.id)}
        <li class:done={task.done}>
          <label>
            <input
              type="checkbox"
              checked={task.done}
              onchange={() => toggleTask(task.id)}
            />
            <span class="text">{task.text}</span>
          </label>

          <button
            type="button"
            class="delete"
            aria-label="Supprimer la tâche : {task.text}"
            onclick={() => deleteTask(task.id)}
          >
            <Trash2 size={18} />
          </button>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<style>
  .page {
    max-width: 820px;
  }

  .module {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 3px;
    color: var(--text-muted);
  }

  h1 {
    margin: 6px 0 4px;
    font-family: var(--font-title);
    font-size: 28px;
    letter-spacing: 2px;
    color: var(--text-primary);
    text-shadow: 0 0 14px rgba(244, 246, 251, 0.6);
  }

  .counter {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 13px;
    letter-spacing: 2px;
    color: var(--text-muted);
  }

  .cyan { color: var(--accent); }
  .green { color: var(--accent-green); }
  .sep { margin: 0 8px; }

  /* --- Formulaire façon terminal --- */
  .add-task {
    display: flex;
    gap: 12px;
    margin: 24px 0;
  }

  .field {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 16px;
    background: rgba(10, 14, 36, 0.85);
    border: 1px solid rgba(0, 217, 255, 0.3);
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
  }

  /* Le champ s'allume quand on écrit dedans */
  .field:focus-within {
    border-color: var(--accent);
    box-shadow: inset 0 0 16px rgba(0, 217, 255, 0.15);
  }

  .prompt {
    font-family: var(--font-mono);
    font-size: 20px;
    color: var(--accent);
  }

  .field input {
    flex: 1;
    min-height: 48px;
    background: transparent;
    border: 0;
    outline: none;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 15px;
  }

  .add-task button {
    padding: 0 22px;
    border: 0;
    background: var(--accent);
    color: var(--bg);
    font-family: var(--font-title);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
    cursor: pointer;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
    transition: background 0.2s;
  }

  .add-task button:hover {
    background: #7aeaff;
  }

  /* --- Liste des tâches --- */
  .task-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .task-list li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 14px;
    background: rgba(20, 24, 52, 0.7);
    backdrop-filter: blur(10px);
    box-shadow: inset 3px 0 0 var(--accent); /* barre cyan à gauche */
    clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
    transition: box-shadow 0.2s, background 0.2s;
  }

  .task-list li:hover {
    background: rgba(0, 217, 255, 0.07);
  }

  /* Une tâche terminée : barre verte, texte barré et discret */
  .task-list li.done {
    box-shadow: inset 3px 0 0 var(--accent-green);
  }

  li.done .text {
    text-decoration: line-through;
    opacity: 0.5;
  }

  /* Contour visible quand on navigue au clavier */
  .task-list li:has(input:focus-visible) {
    outline: 2px solid var(--accent);
  }

  label {
    display: flex;
    align-items: center;
    gap: 14px;
    cursor: pointer;
  }

  /* --- La case à cocher en voyant hexagonal --- */
  input[type="checkbox"] {
    appearance: none; /* on retire le style par défaut du navigateur */
    margin: 0;
    flex: none;
    width: 22px;
    height: 24px;
    clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
    background: rgba(155, 92, 255, 0.35);
    cursor: pointer;
    transition: background 0.2s;
  }

  input[type="checkbox"]:hover {
    background: rgba(0, 217, 255, 0.45);
  }

  /* Cochée : le voyant s'allume (centre blanc, bord cyan) */
  input[type="checkbox"]:checked {
    background: radial-gradient(circle, #e0fbff 0 22%, var(--accent) 30%);
  }

  .delete {
    display: flex;
    padding: 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
  }

  .delete:hover {
    color: #ff5c7a;
    background: rgba(255, 92, 122, 0.12);
    box-shadow: 0 0 12px rgba(255, 92, 122, 0.3);
  }

  .empty {
    padding: 24px;
    text-align: center;
    font-family: var(--font-mono);
    letter-spacing: 1px;
    color: var(--text-muted);
    border: 1px dashed rgba(155, 92, 255, 0.4);
  }
</style>