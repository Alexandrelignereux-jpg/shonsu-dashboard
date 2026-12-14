<script>
  // Les rendez-vous du jour (en dur pour l'instant, PocketBase plus tard)
  const events = [
    {
      id: 1,
      start: "14:30",
      end: "15:30",
      title: "Session de formation",
      description: "Apprentissage de Svelte 5",
    },
  ];

  // L'heure actuelle, mise à jour chaque minute
  let now = $state(new Date());

  $effect(() => {
    const timer = setInterval(() => {
      now = new Date();
    }, 60000);
    return () => clearInterval(timer);
  });

  let today = $derived(
    now.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })
  );

  let nowMinutes = $derived(now.getHours() * 60 + now.getMinutes());

  /** Transforme "14:30" en minutes depuis minuit (870)
   * @param {string} time */
  function toMinutes(time) {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  }

  // La frise va de 8h (480 min) à 20h (1200 min), soit 720 minutes
  const DAY_START = 8 * 60;
  const DAY_LENGTH = 12 * 60;

  /** Position (en %) d'un moment sur la frise
   * @param {number} minutes */
  function toPercent(minutes) {
    const percent = ((minutes - DAY_START) / DAY_LENGTH) * 100;
    return Math.min(Math.max(percent, 0), 100);
  }

  /** Statut d'un rendez-vous selon l'heure actuelle
   * @param {{ start: string, end: string }} event */
  function getStatus(event) {
    if (nowMinutes < toMinutes(event.start)) return { css: "upcoming", label: "À VENIR" };
    if (nowMinutes < toMinutes(event.end)) return { css: "live", label: "EN COURS" };
    return { css: "past", label: "TERMINÉ" };
  }
</script>

<section class="page">
  <p class="module">// MODULE 02 · PLANNING DE VOL</p>
  <h1>Mon agenda</h1>
  <p class="date">{today}</p>

  <!-- Frise de la journée -->
  <div class="timeline-panel">
    <div class="timeline">
      {#each events as event (event.id)}
        <div
          class="block"
          style="left: {toPercent(toMinutes(event.start))}%; width: {toPercent(toMinutes(event.end)) - toPercent(toMinutes(event.start))}%"
        ></div>
      {/each}
      <div class="now" style="left: {toPercent(nowMinutes)}%"></div>
    </div>
    <div class="hours">
      <span>08h</span><span>11h</span><span>14h</span><span>17h</span><span>20h</span>
    </div>
  </div>

  <!-- Liste des rendez-vous -->
  {#if events.length === 0}
    <p class="empty">Aucun rendez-vous aujourd'hui. Ciel dégagé !</p>
  {:else}
    <ul class="events">
      {#each events as event (event.id)}
        {@const status = getStatus(event)}
        <li class="event {status.css}">
          <div class="time">
            <span>{event.start}</span>
            <span class="end">{event.end}</span>
          </div>
          <div class="details">
            <h2>{event.title}</h2>
            <p>{event.description}</p>
          </div>
          <span class="status">{status.label}</span>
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
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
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
    clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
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
  .upcoming .status { color: var(--accent); border-color: rgba(0, 217, 255, 0.4); }
  .live .status { color: var(--accent-green); border-color: rgba(93, 242, 168, 0.5); animation: pulse 1.4s ease-in-out infinite; }
  .live { box-shadow: inset 3px 0 0 var(--accent-green), 0 0 0 1px rgba(93, 242, 168, 0.3); }
  .past { opacity: 0.55; }
  .past .status { color: var(--text-muted); border-color: rgba(139, 149, 184, 0.4); }

  .empty {
    padding: 24px;
    text-align: center;
    font-family: var(--font-mono);
    color: var(--text-muted);
    border: 1px dashed rgba(155, 92, 255, 0.4);
  }

  @keyframes pulse {
    50% { opacity: 0.4; }
  }
</style>