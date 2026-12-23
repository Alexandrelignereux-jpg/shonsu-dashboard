<script>
  import Sidebar from "./components/Sidebar.svelte";
  import Header from "./components/Header.svelte";
  import Home from "./components/Home.svelte";
  import Login from "./components/Login.svelte";
  import SpaceBackground from "./components/SpaceBackground.svelte";
  import Agenda from "./components/pages/Agenda.svelte";
  import Tasks from "./components/pages/Tasks.svelte";
  import Training from "./components/pages/Training.svelte";
  import Budget from "./components/pages/Budget.svelte";
  import Family from "./components/pages/Family.svelte";
  import Gaming from "./components/pages/Gaming.svelte";
  import Settings from "./components/pages/Settings.svelte";
  import Ai from "./components/pages/Ai.svelte";
  import { auth } from "./lib/auth.svelte.js";
  import { settings } from "./lib/settings.svelte.js";
  import { initSpotify } from "./lib/spotify.svelte.js";
  import { loadTasks } from "./lib/tasks.svelte.js";
  import { loadEvents } from "./lib/agenda.svelte.js";

  // Dès qu'on est connecté, on charge les tâches et l'agenda
  $effect(() => {
    if (auth.isLoggedIn) {
      loadTasks();
      loadEvents();
    }
  });

  // Ajoute ou retire la classe "reduce-motion" sur <body> selon la préférence
  $effect(() => {
    document.body.classList.toggle("reduce-motion", settings.reduceMotion);
  });

  initSpotify();

  let activePage = $state("home");

  /** @param {string} page */
  function navigateTo(page) {
    activePage = page;
  }
</script>

{#if auth.isLoggedIn}
  <div class="dashboard-layout">
    <SpaceBackground />
    <Sidebar activeMenu={activePage} onNavigate={navigateTo} />

    <main class="dashboard-content">
      <Header />

      {#if activePage === "home"}
        <Home />
      {:else if activePage === "agenda"}
        <Agenda />
      {:else if activePage === "tasks"}
        <Tasks />
      {:else if activePage === "training"}
        <Training />
      {:else if activePage === "budget"}
        <Budget />
      {:else if activePage === "family"}
        <Family />
      {:else if activePage === "gaming"}
        <Gaming />
      {:else if activePage === "settings"}
        <Settings />
      {:else if activePage === "ai"}
        <Ai />
      {/if}
    </main>
  </div>
{:else}
  <SpaceBackground />
  <Login />
{/if}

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

  @media (max-width: 768px) {
    .dashboard-layout {
      flex-direction: column;
    }

    .dashboard-content {
      padding: 16px 16px 96px; /* 96px en bas : la place de la barre de navigation */
    }
  }
</style>
