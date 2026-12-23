<script>
  import { Plus, X, Trash2 } from "lucide-svelte";
  import PageHeader from "../PageHeader.svelte";
  import {
    agendaStore,
    loadEvents,
    addEvent,
    deleteEvent,
    CATEGORIES,
  } from "../../lib/agenda.svelte.js";
  import { toMinutes, toDateKey, formatDate } from "../../lib/dates.js";

  // À chaque ouverture de la page, on récupère les dernières nouveautés
  loadEvents();

  // --- L'heure actuelle, mise à jour chaque minute ---
  let now = $state(new Date());

  $effect(() => {
    const timer = setInterval(() => {
      now = new Date();
    }, 60000);
    return () => clearInterval(timer);
  });

  let today = $derived(
    now.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }),
  );
  let todayKey = $derived(toDateKey(now));
  let nowMinutes = $derived(now.getHours() * 60 + now.getMinutes());

  // --- On sépare les rendez-vous du jour et ceux des jours suivants ---
  let todayEvents = $derived(
    agendaStore.events.filter((event) => event.date === todayKey),
  );
  let nextEvents = $derived(
    agendaStore.events.filter((event) => event.date > todayKey),
  );

  // --- La frise va de 8h à 20h, soit 720 minutes ---
  const DAY_START = 8 * 60;
  const DAY_LENGTH = 12 * 60;

  /** Position (en %) d'un moment sur la frise
   * @param {number} minutes */
  function toPercent(minutes) {
    const percent = ((minutes - DAY_START) / DAY_LENGTH) * 100;
    return Math.min(Math.max(percent, 0), 100);
  }

  /** Statut d'un rendez-vous du jour selon l'heure actuelle
   * @param {{ start: string, end: string }} event */
  function getStatus(event) {
    if (nowMinutes < toMinutes(event.start))
      return { css: "upcoming", label: "À VENIR" };
    if (nowMinutes < toMinutes(event.end))
      return { css: "live", label: "EN COURS" };
    return { css: "past", label: "TERMINÉ" };
  }

  // --- Formulaire d'ajout ---
  let showForm = $state(false);
  let formError = $state("");

  /** @param {SubmitEvent} submitEvent */
  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault();
    formError = "";

    const form = /** @type {HTMLFormElement} */ (submitEvent.currentTarget);
    const formData = new FormData(form);
    /** @param {string} name */
    const read = (name) => String(formData.get(name) ?? "").trim();

    const data = {
      title: read("title"),
      description: read("description"),
      date: read("date"),
      start: read("start"),
      end: read("end"),
      category: read("category"),
    };

    if (data.end <= data.start) {
      formError = "L'heure de fin doit être après l'heure de début.";
      return;
    }

    try {
      await addEvent(data);
      showForm = false;
    } catch (error) {
      console.error(error);
      formError = "Le rendez-vous n'a pas pu être enregistré.";
    }
  }
</script>

<!-- Un "snippet" : un morceau de HTML réutilisable dans cette page -->
{#snippet eventRow(event, css, label)}
  <li class="event {css}">
    <div class="time">
      {#if event.allDay}
        <span>Jour</span>
        <span class="end">entier</span>
      {:else}
        <span>{event.start}</span>
        <span class="end">{event.end}</span>
      {/if}
    </div>
    <div class="details">
      <h2>{event.title}</h2>
      <p>{event.description || event.category}</p>
    </div>
    <span class="status">{label}</span>
    {#if event.source === "google"}
      <!-- Les rendez-vous Google se modifient dans Google Agenda -->
      <span class="google">GOOGLE</span>
    {:else}
      <button
        type="button"
        class="delete"
        aria-label="Supprimer le rendez-vous : {event.title}"
        onclick={() => deleteEvent(event.id)}
      >
        <Trash2 size={18} />
      </button>
    {/if}
  </li>
{/snippet}

<section class="page">
  <PageHeader module="// MODULE 02 · PLANNING DE VOL" title="Mon agenda" />

  <div class="toolbar">
    <p class="date">{today}</p>
    <button type="button" class="toggle" onclick={() => (showForm = !showForm)}>
      {#if showForm}
        <X size={16} /> FERMER
      {:else}
        <Plus size={16} /> AJOUTER
      {/if}
    </button>
  </div>

  {#if showForm}
    <form class="add-event" onsubmit={handleSubmit}>
      <label class="wide">
        Titre
        <input type="text" name="title" required />
      </label>
      <label>
        Date
        <input type="date" name="date" value={todayKey} required />
      </label>
      <label>
        Début
        <input type="time" name="start" required />
      </label>
      <label>
        Fin
        <input type="time" name="end" required />
      </label>
      <label>
        Catégorie
        <select name="category">
          {#each CATEGORIES as category (category)}
            <option value={category}>{category}</option>
          {/each}
        </select>
      </label>
      <label class="wide">
        Description (facultatif)
        <input type="text" name="description" />
      </label>

      {#if formError}
        <p class="form-error" role="alert">{formError}</p>
      {/if}

      <button type="submit" class="submit">ENREGISTRER</button>
    </form>
  {/if}

  <!-- Frise de la journée -->
  <div class="timeline-panel">
    <div class="timeline">
      {#each todayEvents.filter((event) => !event.allDay) as event (event.id)}
        {@const left = toPercent(toMinutes(event.start))}
        {@const right = toPercent(toMinutes(event.end))}
        <div class="block" style="left: {left}%; width: {right - left}%"></div>
      {/each}
      <div class="now" style="left: {toPercent(nowMinutes)}%"></div>
    </div>
    <div class="hours">
      <span>08h</span><span>11h</span><span>14h</span><span>17h</span><span
        >20h</span
      >
    </div>
  </div>

  {#if agendaStore.warning}
    <p class="warning" role="status">⚠ {agendaStore.warning}</p>
  {/if}

  <!-- Rendez-vous -->
  {#if agendaStore.loading}
    <p class="empty">Chargement du planning de vol...</p>
  {:else if agendaStore.error}
    <p class="empty">{agendaStore.error}</p>
  {:else}
    {#if todayEvents.length === 0}
      <p class="empty">Aucun rendez-vous aujourd'hui. Ciel dégagé !</p>
    {:else}
      <ul class="events">
        {#each todayEvents as event (event.id)}
          {@const status = getStatus(event)}
          {@render eventRow(event, status.css, status.label)}
        {/each}
      </ul>
    {/if}

    {#if nextEvents.length > 0}
      <h2 class="section-title">Prochains jours</h2>
      <ul class="events">
        {#each nextEvents as event (event.id)}
          {@render eventRow(event, "upcoming", formatDate(event.date))}
        {/each}
      </ul>
    {/if}
  {/if}
</section>

<style>
  .page {
    max-width: 820px;
  }

  .date {
    margin: 0 0 24px;
    font-family: var(--font-mono);
    font-size: 13px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--accent);
  }

  /* --- Frise --- */
  .timeline-panel {
    padding: 22px 24px 16px;
    margin-bottom: 20px;
    background: rgba(20, 24, 52, 0.7);
    backdrop-filter: blur(10px);
    clip-path: polygon(
      0 0,
      calc(100% - 20px) 0,
      100% 20px,
      100% 100%,
      20px 100%,
      0 calc(100% - 20px)
    );
    box-shadow: inset 0 2px 0 rgba(155, 92, 255, 0.6);
  }

  .timeline {
    position: relative;
    height: 8px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.08);
  }

  .block {
    position: absolute;
    top: 0;
    height: 8px;
    border-radius: 4px;
    background: var(--accent-purple);
    box-shadow: 0 0 10px var(--accent-purple);
  }

  .now {
    position: absolute;
    top: -6px;
    width: 2px;
    height: 20px;
    background: var(--accent-green);
    box-shadow: 0 0 8px var(--accent-green);
  }

  .hours {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text-muted);
  }

  /* --- Rendez-vous --- */
  .events {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .event {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 16px 18px;
    background: rgba(20, 24, 52, 0.7);
    backdrop-filter: blur(10px);
    box-shadow: inset 3px 0 0 var(--accent-purple);
    clip-path: polygon(
      0 0,
      calc(100% - 14px) 0,
      100% 14px,
      100% 100%,
      14px 100%,
      0 calc(100% - 14px)
    );
  }

  .time {
    display: flex;
    flex-direction: column;
    font-family: var(--font-mono);
    font-size: 16px;
    color: #c9b0ff;
  }

  .end {
    font-size: 13px;
    color: var(--text-muted);
  }

  .details {
    flex: 1;
  }

  .details h2 {
    margin: 0;
    font-size: 16px;
    color: var(--text-primary);
  }

  .details p {
    margin: 2px 0 0;
    font-size: 13px;
  }

  .status {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 2px;
    padding: 4px 10px;
    border: 1px solid;
  }

  /* Une couleur par statut */
  .upcoming .status {
    color: var(--accent);
    border-color: rgba(0, 217, 255, 0.4);
  }
  .live .status {
    color: var(--accent-green);
    border-color: rgba(93, 242, 168, 0.5);
    animation: pulse 1.4s ease-in-out infinite;
  }
  .live {
    box-shadow:
      inset 3px 0 0 var(--accent-green),
      0 0 0 1px rgba(93, 242, 168, 0.3);
  }
  .past {
    opacity: 0.55;
  }
  .past .status {
    color: var(--text-muted);
    border-color: rgba(139, 149, 184, 0.4);
  }

  .empty {
    padding: 24px;
    text-align: center;
    font-family: var(--font-mono);
    color: var(--text-muted);
    border: 1px dashed rgba(155, 92, 255, 0.4);
  }

  @keyframes pulse {
    50% {
      opacity: 0.4;
    }
  }

  /* --- Barre du haut et formulaire --- */
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 24px;
  }

  .toolbar .date {
    margin: 0;
  }

  .toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 16px;
    border: 1px solid var(--accent);
    background: rgba(0, 217, 255, 0.08);
    color: var(--accent);
    font-family: var(--font-title);
    font-size: 12px;
    letter-spacing: 2px;
    cursor: pointer;
  }

  .toggle:hover {
    background: rgba(0, 217, 255, 0.18);
  }

  .add-event {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 16px;
    margin-bottom: 24px;
    padding: 22px;
    background: rgba(10, 14, 36, 0.85);
    box-shadow: inset 0 2px 0 var(--accent);
  }

  .add-event label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 1px;
    color: var(--text-muted);
  }

  .add-event .wide,
  .form-error,
  .submit {
    grid-column: 1 / -1; /* prend toute la largeur */
  }

  .add-event input,
  .add-event select {
    width: 100%;
    min-height: 44px;
    padding: 0 12px;
    background: rgba(20, 24, 52, 0.9);
    border: 1px solid rgba(0, 217, 255, 0.3);
    color: var(--text-primary);
    color-scheme: dark; /* calendrier et horloge en version sombre */
    font-family: var(--font-main);
    font-size: 16px;
  }

  .add-event input:focus,
  .add-event select:focus {
    outline: none;
    border-color: var(--accent);
  }

  .form-error {
    margin: 0;
    color: #ff8fa3;
  }

  .submit {
    min-height: 44px;
    border: 0;
    background: var(--accent);
    color: var(--bg);
    font-family: var(--font-title);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
    cursor: pointer;
  }

  .section-title {
    margin: 28px 0 12px;
    font-family: var(--font-title);
    font-weight: 500;
    font-size: 16px;
    color: var(--text-primary);
  }

  .delete {
    display: flex;
    padding: 10px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
  }

  .delete:hover {
    color: #ff5c7a;
    background: rgba(255, 92, 122, 0.12);
  }

  .google {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 1px;
    color: var(--text-muted);
  }

  .warning {
    margin: 0 0 16px;
    font-family: var(--font-mono);
    font-size: 13px;
    color: #ffb347;
  }

  @media (max-width: 768px) {
    .event {
      gap: 10px;
      padding: 14px 12px;
    }

    .status {
      padding: 4px 6px;
      letter-spacing: 0;
    }
  }
</style>