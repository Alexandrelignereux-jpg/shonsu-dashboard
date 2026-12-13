<script>
  import Widget from "./Widget.svelte";
  import { remainingCount } from "../lib/tasks.svelte.js";
  import { getWeather } from "../lib/weather.js";

  // On lance la demande une fois, à l'ouverture de l'Accueil
  const weatherPromise = getWeather();
</script>

<section class="home-page">
  <h1>SHONSU DASHBOARD</h1>
  <p>Bienvenue dans ton espace personnel.</p>

  <div class="widgets-grid">
    <Widget
      title="Tâches"
      value={remainingCount()}
      description="Tâche(s) restante(s)"
    />
    {#await weatherPromise}
      <Widget title="Météo · Landaul" value="..." description="Chargement..." />
    {:then weather}
      <Widget
        title="Météo · Landaul"
        value="{weather.temperature}°C"
        description={weather.description}
      />
    {:catch}
      <Widget
        title="Météo · Landaul"
        value="--"
        description="Météo indisponible"
      />
    {/await}
    <Widget
      title="Agenda"
      value="14h30"
      description="Rendez-vous aujourd'hui"
    />
    <Widget
      title="Formation"
      value="Svelte 5"
      description="Apprentissage en cours"
    />
  </div>
</section>

<style>
  .widgets-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
  }
</style>
