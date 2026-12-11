<script>
  import Sidebar from "./components/Sidebar.svelte";
  import Header from "./components/Header.svelte";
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
  </main>
</div>

<style>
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