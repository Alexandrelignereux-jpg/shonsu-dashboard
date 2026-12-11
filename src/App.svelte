<script>
  import Sidebar from "./components/Sidebar.svelte";
  import Header from "./components/Header.svelte";
  import Widget from "./components/Widget.svelte";
  import Home from "./components/Home.svelte";
  import Agenda from "./components/pages/Agenda.svelte";
  let activePage = $state("Accueil");
  /** @param {string} page */
function navigateTo(page) {
  activePage = page;
}
</script>

<div class="dashboard-layout">
  <Sidebar activeMenu={activePage} onNavigate={navigateTo} />

  <main class="dashboard-content">
    <Header />
   {#if activePage === "Accueil"}
  <Home />
{:else if activePage === "Agenda"}
  <Agenda />
{:else}
  <h1>{activePage}</h1>
  <p>Bienvenue dans ton espace {activePage}.</p>
{/if}
    <div class="widgets-grid">
      <Widget title="Météo" value="18°C" description="Ensoleillé" />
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
  </main>
</div>

<style>
  .widgets-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }

  .dashboard-layout {
    display: flex;
    min-height: 100vh;
  }

  .dashboard-content {
    flex: 1;
    padding: 30px;
    min-width: 0;
  }
</style>
