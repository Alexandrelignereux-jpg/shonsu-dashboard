<script>
    let today = new Date().toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
    });
</script>

<section class="page">
    <h1>Mon agenda</h1>
    <p>{today}</p>

    <div class="agenda-card">
        <div class="agenda-card">
            <div class="agenda-header">
                <h2>Mes rendez-vous</h2>
                <span class="agenda-date">Aujourd'hui</span>
            </div>

            <div class="event">
                <div class="event-time">
                    <span>14:30</span>
                    <span>15:30</span>
                </div>

                <div class="event-details">
                    <h3>Session de formation</h3>
                    <p>Apprentissage de Svelte 5</p>
                </div>
            </div>
        </div>
    </div>
</section>

<style>
    .event {
        display: flex;
        gap: 20px;
        padding: 15px;
        background: var(--glass);
        border-radius: 12px;
        margin-top: 15px;
        transition: all 0.3s ease;
        border: 1px solid transparent;
    }

    .event:hover {
        border-color: var(--accent);
        transform: translateY(-3px);
        box-shadow: 0 0 15px rgba(0, 217, 255, 0.12);
    }

    .page {
        margin-top: 30px;
    }

    h1 {
        color: var(--text-primary);
    }

    .agenda-card {
        margin-top: 25px;
        padding: 25px;
        background: var(--glass);
        border: 1px solid var(--border);
        border-radius: 16px;
    }

    .agenda-card h2 {
        color: var(--accent);
    }
</style>
