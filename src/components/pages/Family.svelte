<script>
  import PageHeader from "../PageHeader.svelte";
  import { agendaStore } from "../../lib/agenda.svelte.js";
  import { toMinutes, toDateKey, formatDate } from "../../lib/dates.js";

  // L'heure actuelle, mise à jour chaque minute
  let now = $state(new Date());

  $effect(() => {
    const timer = setInterval(() => {
      now = new Date();
    }, 60000);
    return () => clearInterval(timer);
  });

  let todayKey = $derived(toDateKey(now));
  let nowMinutes = $derived(now.getHours() * 60 + now.getMinutes());

  // Les rendez-vous de la famille qui ne sont pas encore terminés.
  // Ils sont déjà triés du plus proche au plus lointain.
  let familyEvents = $derived(
    agendaStore.events.filter(
      (event) =>
        event.category === "Famille" &&
        (event.date > todayKey ||
          (event.date === todayKey && toMinutes(event.end) > nowMinutes)),
    ),
  );

  // En grand : le premier rendez-vous avec une heure précise, sinon le premier tout court.
  // Comme ça, "Vacances de Noël" ne cache pas le dentiste de demain.
  let nextEvent = $derived(
    familyEvents.find((event) => !event.allDay) ?? familyEvents[0],
  );
  let otherEvents = $derived(
    familyEvents.filter((event) => event.id !== nextEvent.id),
  );

  /** Temps restant avant un rendez-vous : "dans 2 h 30", "demain"...
   * @param {{ date: string, start: string, allDay?: boolean }} event */
  function countdown(event) {
    if (event.date === todayKey) {
      if (event.allDay) return "aujourd'hui";
      const minutes = toMinutes(event.start) - nowMinutes;
      if (minutes <= 0) return "en cours";
      if (minutes < 60) return `dans ${minutes} min`;
      const rest = String(minutes % 60).padStart(2, "0");
      return `dans ${Math.floor(minutes / 60)} h ${rest}`;
    }

    // 86 400 000 : le nombre de millisecondes dans une journée
    const start = new Date(`${todayKey}T00:00`).getTime();
    const end = new Date(`${event.date}T00:00`).getTime();
    const days = Math.round((end - start) / 86400000);
    return days === 1 ? "demain" : `dans ${days} jours`;
  }
</script>

<section class="page">
  <PageHeader module="// MODULE 06 · ÉQUIPAGE" title="Ma famille" />

  {#if agendaStore.loading}
    <p class="empty">Appel de l'équipage...</p>
  {:else if agendaStore.error}
    <p class="empty">{agendaStore.error}</p>
  {:else if !nextEvent}
    <p class="empty">
      Rien de prévu pour l'équipage. Ajoute un rendez-vous « Famille » dans
      l'Agenda !
    </p>
  {:else}
    <!-- Le prochain rendez-vous, en grand -->
    <section class="next">
      <p class="next-label">PROCHAIN RENDEZ-VOUS</p>
      <p class="countdown">{countdown(nextEvent)}</p>
      <h2>{nextEvent.title}</h2>
      <p class="when">
        {formatDate(nextEvent.date)} ·
        {nextEvent.allDay
          ? "toute la journée"
          : `${nextEvent.start} à ${nextEvent.end}`}
      </p>
      {#if nextEvent.description}
        <p class="description">{nextEvent.description}</p>
      {/if}
    </section>

    <!-- Les suivants -->
    {#if otherEvents.length > 0}
      <h2 class="section-title">Ensuite</h2>
      <ul>
        {#each otherEvents as event (event.id)}
          <li>
            <div class="date">
              <span>{formatDate(event.date)}</span>
              <span class="hour">{event.allDay ? "journée" : event.start}</span>
            </div>
            <div class="details">
              <h3>{event.title}</h3>
              {#if event.description}<p>{event.description}</p>{/if}
            </div>
            <span class="badge">{countdown(event)}</span>
          </li>
        {/each}
      </ul>
    {/if}
  {/if}
</section>

<style>
  .page {
    max-width: 820px;
  }

  /* --- Prochain rendez-vous --- */
  .next {
    margin-top: 24px;
    padding: 26px 28px;
    background: rgba(20, 24, 52, 0.7);
    backdrop-filter: blur(10px);
    box-shadow: inset 0 2px 0 var(--accent);
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
  }

  .next p,
  .next h2 {
    margin: 0;
  }

  .next-label {
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 3px;
    color: var(--text-muted);
  }

  .next .countdown {
    margin: 8px 0 14px;
    font-family: var(--font-title);
    font-weight: 700;
    font-size: 34px;
    color: var(--accent);
    text-shadow: 0 0 18px rgba(0, 217, 255, 0.5);
  }

  .next h2 {
    font-size: 20px;
    color: var(--text-primary);
  }

  .next .when {
    margin-top: 4px;
    font-family: var(--font-mono);
    font-size: 14px;
    color: #c9b0ff;
  }

  .next .description {
    margin-top: 10px;
    font-size: 14px;
  }

  /* --- Liste des suivants --- */
  .section-title {
    margin: 28px 0 12px;
    font-family: var(--font-title);
    font-weight: 500;
    font-size: 16px;
    color: var(--text-primary);
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  li {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px 18px;
    background: rgba(20, 24, 52, 0.7);
    backdrop-filter: blur(10px);
    box-shadow: inset 3px 0 0 var(--accent-purple);
    clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
  }

  .date {
    display: flex;
    flex-direction: column;
    font-family: var(--font-mono);
    font-size: 14px;
    white-space: nowrap;
    color: #c9b0ff;
  }

  .hour {
    color: var(--text-muted);
  }

  .details {
    flex: 1;
    min-width: 0;
  }

  .details h3 {
    margin: 0;
    font-size: 16px;
    color: var(--text-primary);
  }

  .details p {
    margin: 2px 0 0;
    font-size: 13px;
  }

  .badge {
    padding: 4px 8px;
    border: 1px solid rgba(0, 217, 255, 0.4);
    font-family: var(--font-mono);
    font-size: 12px;
    white-space: nowrap;
    color: var(--accent);
  }

  .empty {
    margin-top: 24px;
    padding: 24px;
    text-align: center;
    font-family: var(--font-mono);
    color: var(--text-muted);
    border: 1px dashed rgba(155, 92, 255, 0.4);
  }
</style>