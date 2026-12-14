<script>
  import Gauge from "./Gauge.svelte";
  import { taskStore, remainingCount } from "../lib/tasks.svelte.js";
  import { getWeather } from "../lib/weather.js";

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
    now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
  );
  let date = $derived(
    now.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })
  );
  // Part de la journée écoulée (1440 minutes dans une journée)
  let dayPercent = $derived(((now.getHours() * 60 + now.getMinutes()) / 1440) * 100);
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
        <Gauge percent={0} color="#9b5cff" value="..." sub="Chargement" label="MÉTÉO · LANDAUL" ariaLabel="Météo en chargement" />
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
        <Gauge percent={0} color="#9b5cff" value="--" sub="Indisponible" label="MÉTÉO · LANDAUL" ariaLabel="Météo indisponible" />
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

<style>
  /* Le cadre : un grand faisceau tourne derrière, seul un liseré de 2px reste visible */
  .energy {
    position: relative;
    overflow: hidden;
    padding: 2px;
    clip-path: polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 28px 100%, 0 calc(100% - 28px));
  }

  .energy::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 200%;
    aspect-ratio: 1;
    translate: -50% -50%;
    background: conic-gradient(from 0deg, transparent 0 62%, #00d9ff 78%, #9b5cff 88%, transparent 100%);
    animation: spin 6s linear infinite;
  }

  .energy-in {
    position: relative;
    padding: 28px;
    background: rgba(10, 14, 36, 0.92);
    clip-path: polygon(0 0, calc(100% - 27px) 0, 100% 27px, 100% 100%, 27px 100%, 0 calc(100% - 27px));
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

  .tl { top: 10px; left: 10px; border-top-width: 2px; border-left-width: 2px; border-top-left-radius: 8px; }
  .tr { top: 10px; right: 10px; border-top-width: 2px; border-right-width: 2px; border-top-right-radius: 8px; }
  .bl { bottom: 10px; left: 10px; border-bottom-width: 2px; border-left-width: 2px; border-bottom-left-radius: 8px; }
  .br { bottom: 10px; right: 10px; border-bottom-width: 2px; border-right-width: 2px; border-bottom-right-radius: 8px; }

  @keyframes spin {
    to { rotate: 360deg; }
  }
</style>