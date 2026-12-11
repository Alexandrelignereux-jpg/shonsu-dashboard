<script>
    import { Bell, UserRound } from "lucide-svelte";
    let notifications = $state(3);
    function clearNotifications() {
        notifications = 0;
    }
</script>

<header>
    <div class="header-title">
        <h1>Mon espace</h1>
        <p>Bienvenue sur ton Shonsu Dashboard</p>
    </div>

    <div class="header-actions">
        <button
            class="icon-button"
            aria-label="Notifications"
            onclick={clearNotifications}
        >
            <Bell size={20} />
            {#if notifications > 0}
                <span class="notification-count">{notifications}</span>
            {/if}
        </button>

        <div class="user-profile">
            <UserRound size={20} />
            <span>Shonsu</span>
        </div>
        <!-- Notifications et profil viendront ici -->
    </div>
</header>

<style>
    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 30px;
        background: var(--glass);
        border: 1px solid var(--border);
        border-radius: 12px;
    }

    .header-title h1 {
        color: var(--text-primary);
        font-size: 24px;
        margin: 0 0 5px;
    }

    .header-title p {
        color: var(--text);
        font-size: 14px;
    }

    .header-actions {
        display: flex;
        align-items: center;
        gap: 15px;
    }

    .icon-button {
        background: transparent;
        border: 1px solid var(--border);
        color: var(--accent);
        padding: 10px;
        border-radius: 10px;
        cursor: pointer;
        position: relative;
    }

    .notification-count {
        position: absolute;
        top: -6px;
        right: -6px;
        background: var(--accent-purple);
        color: white;
        font-size: 11px;
        font-weight: bold;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .user-profile {
        display: flex;
        align-items: center;
        gap: 10px;
        color: var(--text-primary);
        padding: 10px 15px;
        background: var(--glass);
        border-radius: 10px;
    }
</style>
