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
    } from "lucide-svelte";
    let { activeMenu, onNavigate } = $props();
    const menuItems = [
        { id: "home", label: "Accueil", icon: House },
        { id: "agenda", label: "Agenda", icon: CalendarDays },
        { id: "tasks", label: "Tâches", icon: CheckSquare },
        { id: "training", label: "Formation", icon: GraduationCap },
        { id: "budget", label: "Budget", icon: Wallet },
        { id: "family", label: "Famille", icon: Users },
        { id: "gaming", label: "Jeux vidéo", icon: Gamepad2 },
    ];
</script>

<aside>
    <div class="sidebar-header">
        <h2>SHONSU</h2>
        <p>DASHBOARD</p>
    </div>

    <nav>
        <ul>
            {#each menuItems as item (item.id)}
                {@const Icon = item.icon}
                <li>
                    <button
                        type="button"
                        class:active={activeMenu === item.id}
                        onclick={() => onNavigate(item.id)}
                    >
                        <Icon size={20} />
                        <span>{item.label}</span>
                    </button>
                </li>
            {/each}
        </ul>
    </nav>

    <div class="sidebar-footer">
        <button
            type="button"
            class:active={activeMenu === "settings"}
            onclick={() => onNavigate("settings")}
        >
            <Settings size={20} />
            <span>Paramètres</span>
        </button>
    </div>
</aside>

<style>
    aside {
        width: 250px;
        min-height: 100vh;
        background: var(--bg-secondary);
        padding: 25px;
        display: flex;
        flex-direction: column;
    }

    .sidebar-header {
        margin-bottom: 40px;
    }

    .sidebar-header h2 {
        color: var(--accent);
        margin: 0;
        font-size: 26px;
        font-weight: 800;
        letter-spacing: 3px;
        text-shadow: 0 0 15px rgba(0, 217, 255, 0.35);
    }

    .sidebar-header p {
        color: var(--text);
        margin-bottom: 0;
        font-size: 11px;
        letter-spacing: 4px;
        margin-top: 5px;
    }

    nav ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    nav li {
        list-style: none;
    }

    .sidebar-footer {
        margin-top: auto;
    }

    nav button {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
        transition: background 0.3s;
        border-left: 3px solid transparent;
    }

    nav button:hover {
        background: var(--glass);
        color: var(--accent);
    }

    nav button.active {
        background: rgba(0, 217, 255, 0.1);
        color: var(--accent);
        border-left: 3px solid var(--accent);
        box-shadow: 0 0 15px rgba(0, 217, 255, 0.08);
    }

    .sidebar-footer button {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
    }

    .sidebar-footer button:hover,
    .sidebar-footer button.active {
        background: var(--glass);
        color: var(--accent);
    }

    .sidebar-footer button.active {
        border-left: 3px solid var(--accent);
    }
</style>
