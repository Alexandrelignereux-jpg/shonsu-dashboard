<script>
  import Gauge from "./Gauge.svelte";
  import { taskStore, remainingCount } from "../lib/tasks.svelte.js";
  import { getWeather } from "../lib/weather.js";
  import SpotifyWidget from "./SpotifyWidget.svelte";
  import { agendaStore } from "../lib/agenda.svelte.js";
  import { toMinutes, toDateKey } from "../lib/dates.js";

  // --- Tâches ---
  let total = $derived(taskStore.tasks.length);
  let done = $derived(total - remainingCount());
  let tasksPercent = $derived(total === 0 ? 0 : (done / total) * 100);

  // --- Météo ---
  const weatherPromise = getWeather();

  /** Place la température sur une échelle de -5°C (0 %) à 35°C (100 %)
   * @param {number} temperature */
  function temperatureToPercent(temperature) {
    return ((temperature + 5) / 40) * 100;
  }

  // --- Horloge ---
  let now = $state(new Date());

  $effect(() => {
    // Toutes les secondes, on met l'heure à jour
    const timer = setInterval(() => {
      now = new Date();
    }, 1000);

    // Quand on quitte l'Accueil, on arrête le minuteur
    return () => clearInterval(timer);
  });

  let time = $derived(
    now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
  );
  let date = $derived(
    now.toLocaleDateString("fr-FR", {
      weekday: "short",
      day: "numeric",
      month: "short",
    }),
  );
  // Part de la journée écoulée (1440 minutes dans une journée)
  let dayPercent = $derived(
    ((now.getHours() * 60 + now.getMinutes()) / 1440) * 100,
  );
  // --- Agenda : le prochain rendez-vous pas encore terminé ---
  let remainingEvents = $derived(
    agendaStore.events.filter(
      (event) =>
        event.date === toDateKey(now) &&
        toMinutes(event.end) > now.getHours() * 60 + now.getMinutes(),
    ),
  );
  // De préférence un rendez-vous avec une heure, sinon un événement sur la journée
  let nextEvent = $derived(
    remainingEvents.find((event) => !event.allDay) ?? remainingEvents[0],
  );
  // --- Formation : notions pratiquées dans ce projet ---
  const skills = [
    { name: "$state", type: "rune" },
    { name: "$derived", type: "rune" },
    { name: "$effect", type: "rune" },
    { name: "{#each}", type: "syntax" },
    { name: "{#await}", type: "syntax" },
    { name: "fetch", type: "web" },
    { name: "localStorage", type: "web" },
  ];
</script>

<section class="energy">
  <div class="energy-in">
    <!-- Coins de viseur -->
    <span class="corner tl" aria-hidden="true"></span>
    <span class="corner tr" aria-hidden="true"></span>
    <span class="corner bl" aria-hidden="true"></span>
    <span class="corner br" aria-hidden="true"></span>

    <h2>INSTRUMENTS DE BORD</h2>

    <div class="gauges">
      <Gauge
        percent={tasksPercent}
        color="#00d9ff"
        value={String(remainingCount())}
        sub="restante(s)"
        label="TÂCHES · {done}/{total}"
        ariaLabel="Tâches : {done} faites sur {total}"
      />

      {#await weatherPromise}
        <Gauge
          percent={0}
          color="#9b5cff"
          value="..."
          sub="Chargement"
          label="MÉTÉO · LANDAUL"
          ariaLabel="Météo en chargement"
        />
      {:then weather}
        <Gauge
          percent={temperatureToPercent(weather.temperature)}
          color="#9b5cff"
          value="{weather.temperature}°"
          sub={weather.description}
          label="MÉTÉO · LANDAUL"
          ariaLabel="Météo à Landaul : {weather.temperature} degrés, {weather.description}"
        />
      {:catch}
        <Gauge
          percent={0}
          color="#9b5cff"
          value="--"
          sub="Indisponible"
          label="MÉTÉO · LANDAUL"
          ariaLabel="Météo indisponible"
        />
      {/await}

      <Gauge
        percent={dayPercent}
        color="#5df2a8"
        value={time}
        sub={date}
        label="HEURE DE BORD"
        ariaLabel="Heure : {time}"
      />
    </div>
  </div>
</section>

<div class="panels">
  <section class="panel">
    <h2 class="panel-title">Agenda du jour</h2>
    {#if nextEvent}
      <div class="event">
        <span class="event-time">{nextEvent.allDay ? "Jour" : nextEvent.start}</span>
        <div>
          <p class="event-name">{nextEvent.title}</p>
          <p class="event-desc">
            {nextEvent.description || nextEvent.category}
            {#if !nextEvent.allDay}· jusqu'à {nextEvent.end}{/if}
          </p>
        </div>
      </div>
    {:else}
      <p class="event-desc">Plus rien de prévu aujourd'hui.</p>
    {/if}
  </section>

  <section class="panel">
    <h2 class="panel-title">Formation · Svelte 5</h2>
    <p class="panel-sub">Notions déjà pratiquées dans ce projet</p>
    <ul class="chips">
      {#each skills as skill (skill.name)}
        <li class="chip {skill.type}">{skill.name}</li>
      {/each}
    </ul>
  </section>
  <SpotifyWidget />
</div>

<style>
  /* Le cadre : un grand faisceau tourne derrière, seul un liseré de 2px reste visible */
  .energy {
    position: relative;
    overflow: hidden;
    padding: 2px;
    clip-path: polygon(
      0 0,
      calc(100% - 28px) 0,
      100% 28px,
      100% 100%,
      28px 100%,
      0 calc(100% - 28px)
    );
  }

  .energy::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 200%;
    aspect-ratio: 1;
    translate: -50% -50%;
    background: conic-gradient(
      from 0deg,
      transparent 0 62%,
      #00d9ff 78%,
      #9b5cff 88%,
      transparent 100%
    );
    animation: spin 6s linear infinite;
  }

  .energy-in {
    position: relative;
    padding: 28px;
    background: rgba(10, 14, 36, 0.92);
    clip-path: polygon(
      0 0,
      calc(100% - 27px) 0,
      100% 27px,
      100% 100%,
      27px 100%,
      0 calc(100% - 27px)
    );
  }

  h2 {
    margin: 0 0 20px;
    font-family: var(--font-mono);
    font-weight: 400;
    font-size: 12px;
    letter-spacing: 4px;
    color: var(--text-muted);
  }

  .gauges {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 24px;
  }

  .corner {
    position: absolute;
    width: 22px;
    height: 22px;
    border: 0 solid var(--accent);
  }

  .tl {
    top: 10px;
    left: 10px;
    border-top-width: 2px;
    border-left-width: 2px;
    border-top-left-radius: 8px;
  }
  .tr {
    top: 10px;
    right: 10px;
    border-top-width: 2px;
    border-right-width: 2px;
    border-top-right-radius: 8px;
  }
  .bl {
    bottom: 10px;
    left: 10px;
    border-bottom-width: 2px;
    border-left-width: 2px;
    border-bottom-left-radius: 8px;
  }
  .br {
    bottom: 10px;
    right: 10px;
    border-bottom-width: 2px;
    border-right-width: 2px;
    border-bottom-right-radius: 8px;
  }

  .panels {
    margin-top: 24px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
    gap: 20px;
  }

  .panel {
    padding: 24px;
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
    box-shadow: inset 0 2px 0 rgba(0, 217, 255, 0.55); /* liseré cyan en haut */
  }

  .panel-title {
    margin: 0 0 16px;
    font-family: var(--font-title);
    font-weight: 500;
    font-size: 16px;
    letter-spacing: 0;
    color: var(--text-primary);
  }

  .panel-sub {
    margin: -10px 0 16px;
    font-size: 13px;
    color: var(--text-muted);
  }

  .event {
    display: flex;
    gap: 16px;
    align-items: center;
  }

  .event p {
    margin: 0;
  }

  .event-time {
    font-family: var(--font-mono);
    font-size: 15px;
    color: #c9b0ff;
  }

  .event-name {
    font-weight: 600;
    color: var(--text-primary);
  }

  .event-desc {
    margin-top: 2px !important;
    font-size: 13px;
  }

  .chips {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .chip {
    padding: 6px 12px;
    border-radius: 999px;
    border: 1px solid;
    font-family: var(--font-mono);
    font-size: 13px;
  }

  .chip.rune {
    color: var(--accent);
    border-color: rgba(0, 217, 255, 0.35);
  }
  .chip.syntax {
    color: #c9b0ff;
    border-color: rgba(155, 92, 255, 0.45);
  }
  .chip.web {
    color: var(--accent-green);
    border-color: rgba(93, 242, 168, 0.4);
  }

  @keyframes spin {
    to {
      rotate: 360deg;
    }
  }
</style>