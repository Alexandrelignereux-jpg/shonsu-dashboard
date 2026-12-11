<script>
  import Widget from "./Widget.svelte";
</script>

<section class="home-page">
  <h1>SHONSU DASHBOARD</h1>
  <p>Bienvenue dans ton espace personnel.</p>

  <div class="widgets-grid">
    <Widget title="Météo" value="18°C" description="Ensoleillé" />
    <Widget title="Agenda" value="14h30" description="Rendez-vous aujourd'hui" />
    <Widget title="Formation" value="Svelte 5" description="Apprentissage en cours" />
  </div>
</section>

<style>
  .widgets-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 20px;
  }
</style>