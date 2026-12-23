<script>
  import {
    House,
    CalendarDays,
    CheckSquare,
    GraduationCap,
    Wallet,
    Users,
    Settings,
    Gamepad2,
    BrainCircuit,
  } from "lucide-svelte";
  import NavButton from "./NavButton.svelte";

  let { activeMenu, onNavigate } = $props();

  const menuItems = [
    { id: "home", label: "Accueil", icon: House, code: "01" },
    { id: "agenda", label: "Agenda", icon: CalendarDays, code: "02" },
    { id: "tasks", label: "Tâches", icon: CheckSquare, code: "03" },
    { id: "training", label: "Formation", icon: GraduationCap, code: "04" },
    { id: "budget", label: "Budget", icon: Wallet, code: "05" },
    { id: "family", label: "Famille", icon: Users, code: "06" },
    { id: "gaming", label: "Jeux vidéo", icon: Gamepad2, code: "07" },
  ];
</script>

<aside>
  <div class="logo">
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="17"
        fill="none"
        stroke="#9b5cff"
        stroke-width="2"
      />
      <circle
        cx="20"
        cy="20"
        r="10"
        fill="none"
        stroke="#00d9ff"
        stroke-width="2"
        stroke-dasharray="40 23"
      />
      <circle cx="20" cy="20" r="3" fill="#00d9ff" />
    </svg>
    <div>
      <p class="logo-name">SHONSU</p>
      <p class="logo-sub">DASHBOARD</p>
    </div>
  </div>

  <nav aria-label="Menu principal">
    <p class="nav-title">// NAVIGATION</p>
    <ul class="rail">
      {#each menuItems as item (item.id)}
        <li>
          <NavButton
            icon={item.icon}
            label={item.label}
            code={item.code}
            active={activeMenu === item.id}
            onclick={() => onNavigate(item.id)}
          />
        </li>
      {/each}
    </ul>
  </nav>
  <button
    type="button"
    class="ai-nav-button"
    class:active={activeMenu === "ai"}
    aria-current={activeMenu === "ai" ? "page" : undefined}
    aria-label="SHONSU AI"
    onclick={() => onNavigate("ai")}
  >
    <BrainCircuit size={21} />
    <span>SHONSU AI</span>
  </button>

  <NavButton
    icon={Settings}
    label="Paramètres"
    code="SYS"
    active={activeMenu === "settings"}
    onclick={() => onNavigate("settings")}
  />
</aside>

<style>
  .ai-nav-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-height: 48px;
    padding: 10px 14px;
    border: 1px solid rgba(185, 154, 97, 0.35);
    background: rgba(185, 154, 97, 0.06);
    color: #d6b77d;
    font-family: var(--font-title);
    font-size: 11px;
    letter-spacing: 1.5px;
    cursor: pointer;
    transition:
      background 0.2s,
      border-color 0.2s;
  }

  .ai-nav-button:hover,
  .ai-nav-button.active {
    background: rgba(185, 154, 97, 0.14);
    border-color: #b99a61;
  }

  @media (max-width: 768px) {
    .ai-nav-button {
      position: fixed;
      right: 16px;
      bottom: calc(76px + env(safe-area-inset-bottom));
      z-index: 20;
      width: 52px;
      height: 52px;
      min-height: 52px;
      padding: 0;
      border-radius: 50%;
      background: #29201f;
      box-shadow: 0 4px 18px rgba(0, 0, 0, 0.4);
    }

    .ai-nav-button span {
      display: none;
    }

    .ai-nav-button.active {
      display: none;
    }
  }

  aside {
    width: 250px;
    min-height: 100vh;
    padding: 28px 16px;
    display: flex;
    flex-direction: column;
    gap: 32px;
    border-right: 1px solid rgba(155, 92, 255, 0.15);
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 6px;
  }

  .logo p {
    margin: 0;
  }

  .logo-name {
    font-family: var(--font-title);
    font-weight: 700;
    font-size: 18px;
    letter-spacing: 3px;
    color: var(--text-primary);
  }

  .logo-sub {
    margin-top: 2px;
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 4px;
    color: var(--text-muted);
  }

  nav {
    flex-grow: 1; /* pousse le bouton Paramètres tout en bas */
  }

  .nav-title {
    margin: 0 0 10px;
    padding: 0 6px;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 3px;
    color: var(--text-muted);
  }

  .rail {
    position: relative;
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  /* La ligne de circuit qui relie les hexagones */
  .rail::before {
    content: "";
    position: absolute;
    left: 26px;
    top: 24px;
    bottom: 24px;
    width: 1px;
    background: linear-gradient(#9b5cff88, #00d9ff88);
  }

  /* --- Sur téléphone : barre de navigation en bas --- */
  @media (max-width: 768px) {
    aside {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 10; /* passe au-dessus du contenu */
      width: auto;
      min-height: 0;
      flex-direction: row;
      align-items: center;
      gap: 0;
      padding: 6px 8px calc(6px + env(safe-area-inset-bottom));
      background: rgba(6, 11, 26, 0.92);
      backdrop-filter: blur(12px);
      border-right: 0;
      border-top: 1px solid rgba(155, 92, 255, 0.3);
    }

    .logo,
    .nav-title,
    .rail::before {
      display: none;
    }

    .rail {
      flex-direction: row;
      justify-content: space-around;
      gap: 0;
    }
  }
</style>
