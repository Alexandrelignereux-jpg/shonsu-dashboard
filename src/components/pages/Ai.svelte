<script>
    import {
        Sparkles,
        Send,
        Bot,
        UserRound,
        ShieldCheck,
        Trash2,
        Pencil,
    } from "lucide-svelte";

    // Fournisseur IA sélectionné
    let activeProvider = $state("gpt");

    // Message saisi par l'utilisateur
    let draft = $state("");

    // Identifiants des prochains éléments
    let nextMessageId = $state(2);
    let nextConversationId = $state(2);

    // Conversation actuellement sélectionnée
    let activeConversationId = $state(1);
    // État du panneau d'historique
    let isHistoryOpen = $state(false);
    // Gestion du renommage des conversations
    /** @type {number | null} */
    let editingConversationId = $state(null);

    let editedTitle = $state("");

    // Liste des conversations
    let conversations = $state([
        {
            id: 1,
            title: "Nouvelle conversation",
            messages: [
                {
                    id: 1,
                    role: "assistant",
                    content:
                        "Bonjour Alexandre ! Je suis SHONSU AI. Ravi de te retrouver. Comment puis-je t'aider aujourd'hui ?",
                },
            ],
        },
    ]);

    // Conversation active
    let activeConversation = $derived(
        conversations.find(
            (conversation) => conversation.id === activeConversationId,
        ),
    );

    // Messages de la conversation active
    let messages = $derived(activeConversation?.messages ?? []);

    // Nom du fournisseur sélectionné
    let providerName = $derived(activeProvider === "gpt" ? "GPT" : "CLAUDE");

    // Réponse fictive selon le fournisseur
    function getFakeResponse() {
        if (activeProvider === "gpt") {
            return "Je suis GPT, ton assistant SHONSU. Cette réponse est actuellement simulée. Notre connexion OpenAI sera intégrée dans une prochaine étape !";
        }

        return "Je suis Claude, ton assistant SHONSU. Cette réponse est actuellement simulée. Notre connexion Anthropic sera intégrée dans une prochaine étape !";
    }

    // Envoyer un message dans la conversation active
    /** @param {SubmitEvent} event */
    function handleSubmit(event) {
        event.preventDefault();

        const content = draft.trim();
        if (!content || !activeConversation) return;

        // Ajouter le message de l'utilisateur
        activeConversation.messages.push({
            id: nextMessageId++,
            role: "user",
            content,
        });

        // Donner un titre à la conversation avec le premier message
        if (activeConversation.messages.length === 2) {
            activeConversation.title =
                content.length > 30 ? content.slice(0, 30) + "..." : content;
        }

        draft = "";

        // Ajouter la réponse fictive de l'assistant
        activeConversation.messages.push({
            id: nextMessageId++,
            role: "assistant",
            content: getFakeResponse(),
        });
    }
    // Créer une nouvelle conversation
    function createConversation() {
        const newConversation = {
            id: nextConversationId++,
            title: "Nouvelle conversation",
            messages: [
                {
                    id: nextMessageId++,
                    role: "assistant",
                    content:
                        "Bonjour ! Je suis SHONSU AI. Que souhaites-tu faire aujourd'hui ?",
                },
            ],
        };

        conversations.unshift(newConversation);
        activeConversationId = newConversation.id;
        draft = "";
    }
    // Supprimer une conversation
    /** @param {number} conversationId */
    function deleteConversation(conversationId) {
        // Toujours conserver au moins une conversation
        if (conversations.length <= 1) return;

        // Supprimer la conversation sélectionnée
        conversations = conversations.filter(
            (conversation) => conversation.id !== conversationId,
        );

        // Si on supprime la conversation active,
        // sélectionner automatiquement la première restante
        if (activeConversationId === conversationId) {
            activeConversationId = conversations[0].id;
        }
    }
    // Commencer à renommer une conversation
    /** @param {number} conversationId */
    function startRenaming(conversationId) {
        const conversation = conversations.find(
            (item) => item.id === conversationId,
        );

        if (!conversation) return;

        editingConversationId = conversationId;
        editedTitle = conversation.title;
    }

    // Enregistrer le nouveau titre
    function saveConversationTitle() {
        const conversation = conversations.find(
            (item) => item.id === editingConversationId,
        );

        const newTitle = editedTitle.trim();

        if (conversation && newTitle) {
            conversation.title = newTitle;
        }

        editingConversationId = null;
        editedTitle = "";
    }
</script>

<section class={`ai-page ${activeProvider}`}>
    {#if isHistoryOpen}
        <div
            class="history-overlay"
            role="presentation"
            onclick={() => (isHistoryOpen = false)}
        >
            <div
                class="history-panel"
                role="dialog"
                aria-modal="true"
                aria-label="Historique des conversations"
            >
                <div class="history-header">
                    <div>
                        <span class="history-eyebrow">SHONSU AI</span>
                        <h2>Historique</h2>
                    </div>

                    <button
                        type="button"
                        class="history-close"
                        aria-label="Fermer l'historique"
                        onclick={() => (isHistoryOpen = false)}
                    >
                        ×
                    </button>
                </div>

                <button
                    type="button"
                    class="history-new-button"
                    onclick={createConversation}
                >
                    ＋ Nouvelle conversation
                </button>

                <div class="history-list">
                    {#each conversations as conversation (conversation.id)}
                        <div
                            class="history-item"
                            class:active={activeConversationId ===
                                conversation.id}
                        >
                            <button
                                type="button"
                                class="history-select"
                                onclick={() => {
                                    if (
                                        editingConversationId !==
                                        conversation.id
                                    ) {
                                        activeConversationId = conversation.id;
                                        isHistoryOpen = false;
                                    }
                                }}
                            >
                                {#if editingConversationId === conversation.id}
                                    <input
                                        class="history-rename-input"
                                        type="text"
                                        bind:value={editedTitle}
                                        onclick={(event) =>
                                            event.stopPropagation()}
                                        maxlength="40"
                                        aria-label="Nouveau titre de conversation"
                                        onkeydown={(event) => {
                                            if (event.key === "Enter")
                                                saveConversationTitle();
                                            if (event.key === "Escape") {
                                                editingConversationId = null;
                                                editedTitle = "";
                                            }
                                        }}
                                    />
                                {:else}
                                    <span>{conversation.title}</span>
                                {/if}

                                <small>
                                    {conversation.messages.length} messages
                                </small>
                            </button>

                            <button
                                type="button"
                                class="history-rename"
                                aria-label={`Renommer ${conversation.title}`}
                                title="Renommer cette conversation"
                                onclick={(event) => {
                                    event.stopPropagation();
                                    startRenaming(conversation.id);
                                }}
                            >
                                <Pencil size={16} />
                            </button>

                            <button
                                type="button"
                                class="history-delete"
                                aria-label={`Supprimer ${conversation.title}`}
                                title="Supprimer cette conversation"
                                disabled={conversations.length <= 1}
                                onclick={() =>
                                    deleteConversation(conversation.id)}
                            >
                                <Trash2 size={17} />
                            </button>
                        </div>
                    {/each}
                </div>
            </div>
        </div>
    {/if}
    <!-- En-tête -->
    <header class="ai-header">
        <div>
            <p class="eyebrow">// SHONSU ECOSYSTEM · INTELLIGENCE</p>
            <h1>SHONSU <span>AI</span></h1>
            <p class="subtitle">Votre assistant personnel intelligent.</p>
        </div>

        <div class="status">
            <span class="status-dot"></span>
            MODE DÉMONSTRATION
        </div>
    </header>
    <!-- Actions des conversations -->
    <div class="conversation-actions">
        <button
            type="button"
            class="history-button"
            onclick={() => (isHistoryOpen = true)}
        >
            <span>☰</span>
            Historique
        </button>

        <button
            type="button"
            class="new-conversation-button"
            onclick={createConversation}
        >
            <span>＋</span>
            Nouvelle conversation
        </button>
    </div>

    <!-- Sélection du fournisseur -->
    <div class="provider-section">
        <p class="section-label">CHOISIR SON INTELLIGENCE</p>

        <div class="providers">
            <button
                type="button"
                class="provider ivory"
                class:selected={activeProvider === "gpt"}
                aria-pressed={activeProvider === "gpt"}
                onclick={() => (activeProvider = "gpt")}
            >
                <span class="provider-symbol">G</span>
                <span class="provider-info">
                    <strong>GPT</strong>
                    <small>OPENAI</small>
                </span>
                {#if activeProvider === "gpt"}
                    <span class="selected-dot"></span>
                {/if}
            </button>

            <button
                type="button"
                class="provider crimson"
                class:selected={activeProvider === "claude"}
                aria-pressed={activeProvider === "claude"}
                onclick={() => (activeProvider = "claude")}
            >
                <span class="provider-symbol">C</span>
                <span class="provider-info">
                    <strong>CLAUDE</strong>
                    <small>ANTHROPIC</small>
                </span>
                {#if activeProvider === "claude"}
                    <span class="selected-dot"></span>
                {/if}
            </button>
        </div>
    </div>

    <!-- Zone de conversation -->
    <div class="chat-panel">
        <div class="chat-header">
            <div>
                <span class="chat-title">CONVERSATION</span>
                <span class="chat-provider">{providerName}</span>
            </div>

            <Sparkles size={18} />
        </div>

        <div class="messages">
            {#each messages as message (message.id)}
                <article
                    class="message"
                    class:assistant={message.role === "assistant"}
                >
                    <div class="message-avatar">
                        {#if message.role === "assistant"}
                            <Bot size={19} />
                        {:else}
                            <UserRound size={19} />
                        {/if}
                    </div>

                    <div class="message-content">
                        <span class="message-author">
                            {message.role === "assistant"
                                ? "SHONSU AI"
                                : "VOUS"}
                        </span>

                        <p>{message.content}</p>
                    </div>
                </article>
            {/each}
        </div>

        <!-- Saisie du message -->
        <form class="chat-form" onsubmit={handleSubmit}>
            <input
                type="text"
                bind:value={draft}
                placeholder="Écris ton message..."
                aria-label="Ton message"
            />

            <button
                type="submit"
                disabled={!draft.trim()}
                aria-label="Envoyer le message"
            >
                <Send size={19} />
            </button>
        </form>

        <div class="chat-footer">
            <ShieldCheck size={14} />
            <span>ENVIRONNEMENT DE TEST · AUCUN APPEL API</span>
        </div>
    </div>

    <p class="signature">
        SHONSU <span>◆</span> INTELLIGENCE SYSTEM
    </p>
</section>

<style>
    /* Identité visuelle locale à SHONSU AI */

    .ai-page {
        --ai-accent: #f3f0e7;
        --ai-soft: rgba(243, 240, 231, 0.12);
        --ai-border: rgba(243, 240, 231, 0.35);

        max-width: 1250px;
        margin: 0 auto;
        padding-bottom: 30px;
    }

    .ai-page.claude {
        --ai-accent: #b65a64;
        --ai-soft: rgba(182, 90, 100, 0.16);
        --ai-border: rgba(182, 90, 100, 0.45);
    }

    /* En-tête */

    .ai-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 20px;
        margin-bottom: 35px;
    }

    .eyebrow,
    .section-label {
        font-family: var(--font-mono);
        font-size: 11px;
        letter-spacing: 2px;
        color: var(--text-muted);
    }

    .ai-header h1 {
        margin: 12px 0 5px;
        font-family: var(--font-title);
        font-size: clamp(25px, 5vw, 38px);
        letter-spacing: 2px;
        color: var(--text-primary);
    }

    .ai-header h1 span {
        color: var(--ai-accent);
    }

    .subtitle {
        margin: 0;
        color: var(--text-muted);
        font-size: 14px;
    }

    .status {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 9px 12px;
        border: 1px solid var(--border);
        font-family: var(--font-mono);
        font-size: 10px;
        color: var(--text-muted);
    }

    .status-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #d5a45f;
    }
    /* Actions des conversations */

    .conversation-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        margin-bottom: 25px;
    }

    .history-button,
    .new-conversation-button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        padding: 11px 16px;
        font-family: var(--font-title);
        font-size: 11px;
        letter-spacing: 1px;
        cursor: pointer;
        transition:
            background 0.2s,
            border-color 0.2s;
    }

    .history-button {
        border: 1px solid var(--border);
        background: rgba(255, 255, 255, 0.03);
        color: var(--text-primary);
    }

    .history-button:hover {
        border-color: var(--ai-accent);
        background: var(--ai-soft);
    }

    .new-conversation-button {
        border: 1px solid #b99a61;
        background: #251619;
        color: #d6b77d;
    }

    .new-conversation-button:hover {
        background: #352020;
        border-color: #d6b77d;
    }

    .new-conversation-button span {
        font-size: 17px;
        line-height: 1;
    }

    /* Panneau coulissant de l'historique */

    .history-overlay {
        position: fixed;
        inset: 0;
        z-index: 100;
        display: flex;
        background: rgba(0, 0, 0, 0.65);
        backdrop-filter: blur(5px);
        animation: overlay-appear 0.25s ease;
    }

    .history-panel {
        display: flex;
        flex-direction: column;
        width: 320px;
        max-width: 90vw;
        height: 100%;
        padding: 25px 20px;
        background: #10121c;
        border-right: 1px solid rgba(185, 154, 97, 0.45);
        box-shadow: 10px 0 35px rgba(0, 0, 0, 0.4);
        animation: panel-slide-in 0.3s ease;
    }

    .history-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 25px;
    }

    .history-eyebrow {
        color: #b99a61;
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 2px;
    }

    .history-header h2 {
        margin: 7px 0 0;
        color: var(--text-primary);
        font-family: var(--font-title);
        font-size: 22px;
    }

    .history-close {
        width: 36px;
        height: 36px;
        border: 1px solid var(--border);
        background: transparent;
        color: var(--text-primary);
        font-size: 25px;
        cursor: pointer;
    }

    .history-close:hover {
        color: #d6b77d;
        border-color: #b99a61;
    }

    .history-new-button {
        width: 100%;
        padding: 13px;
        border: 1px solid #b99a61;
        background: #251619;
        color: #d6b77d;
        font-family: var(--font-title);
        font-size: 11px;
        letter-spacing: 1px;
        cursor: pointer;
    }

    .history-new-button:hover {
        background: #352020;
    }

    .history-list {
        display: flex;
        flex-direction: column;
        gap: 9px;
        margin-top: 25px;
        overflow-y: auto;
    }

    .history-item {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
    }

    .history-select {
        display: flex;
        flex: 1;
        min-width: 0;
        flex-direction: column;
        align-items: flex-start;
        gap: 7px;
        padding: 0;
        border: none;
        background: transparent;
        color: var(--text-primary);
        text-align: left;
        cursor: pointer;
    }

    .history-delete {
        display: grid;
        place-items: center;
        flex: none;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 1px solid rgba(182, 90, 100, 0.35);
        border-radius: 6px;
        background: rgba(182, 90, 100, 0.08);
        color: #d77b83;
        font-size: 16px;
        cursor: pointer;
        transition: all 0.2s ease;
    }
    /* Bouton de renommage */
    .history-rename {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 34px;
        height: 34px;
        border: 1px solid transparent;
        border-radius: 8px;
        background: transparent;
        color: #b99a61;
        cursor: pointer;
        transition: all 0.2s ease;
    }

    .history-rename:hover {
        background: rgba(185, 154, 97, 0.15);
        border-color: rgba(185, 154, 97, 0.4);
    }

    /* Champ de saisie du titre */
    .history-rename-input {
        width: 100%;
        min-width: 0;
        padding: 5px 7px;
        border: 1px solid #b99a61;
        border-radius: 5px;
        outline: none;
        background: rgba(10, 12, 20, 0.9);
        color: #f3f0e7;
        font: inherit;
        font-size: 13px;
    }

    .history-rename-input:focus {
        box-shadow: 0 0 0 2px rgba(185, 154, 97, 0.2);
    }

    .history-delete:hover:not(:disabled) {
        border-color: #d77b83;
        background: rgba(182, 90, 100, 0.25);
        color: #ffd0d2;
        box-shadow: 0 0 12px rgba(182, 90, 100, 0.18);
        transform: translateY(-1px);
    }

    .history-delete:disabled {
        opacity: 0.2;
        cursor: not-allowed;
    }

    .history-item:hover,
    .history-item.active {
        border-color: #b99a61;
        background: rgba(185, 154, 97, 0.09);
    }

    .history-item span {
        font-size: 13px;
    }

    .history-item small {
        color: var(--text-muted);
        font-family: var(--font-mono);
        font-size: 9px;
    }

    @keyframes overlay-appear {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @keyframes panel-slide-in {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(0);
        }
    }
    /* Fournisseurs */

    .provider-section {
        margin-bottom: 25px;
    }

    .providers {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
        margin-top: 12px;
    }

    .provider {
        position: relative;
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 17px;
        text-align: left;
        background: rgba(255, 255, 255, 0.025);
        border: 1px solid var(--border);
        color: var(--text-primary);
        cursor: pointer;
        transition:
            border-color 0.2s,
            background 0.2s;
    }

    .provider:hover {
        background: rgba(255, 255, 255, 0.05);
    }

    .provider.selected {
        border-color: var(--provider-color);
        background: var(--provider-background);
    }

    .provider.ivory {
        --provider-color: #e4e0d5;
        --provider-background: rgba(228, 224, 213, 0.07);
    }

    .provider.crimson {
        --provider-color: #b96a70;
        --provider-background: rgba(185, 106, 112, 0.08);
    }

    .provider-symbol {
        display: grid;
        place-items: center;
        width: 39px;
        height: 39px;
        border: 1px solid var(--provider-color);
        color: var(--provider-color);
        font-family: var(--font-title);
        font-size: 19px;
    }

    .provider-info {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .provider-info strong {
        font-family: var(--font-title);
        font-size: 13px;
    }

    .provider-info small {
        color: var(--text-muted);
        font-family: var(--font-mono);
        font-size: 10px;
    }

    .selected-dot {
        width: 7px;
        height: 7px;
        margin-left: auto;
        border-radius: 50%;
        background: var(--provider-color);
    }

    /* Conversation */

    .chat-panel {
        overflow: hidden;
        border: 1px solid var(--ai-border);
        background: rgba(10, 13, 27, 0.85);
    }

    .chat-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 17px 20px;
        border-bottom: 1px solid var(--border);
        color: var(--ai-accent);
    }

    .chat-header > div {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .chat-title {
        font-family: var(--font-mono);
        font-size: 12px;
        letter-spacing: 1px;
        color: var(--text-primary);
    }

    .chat-provider {
        padding: 4px 8px;
        background: var(--ai-soft);
        color: var(--ai-accent);
        font-family: var(--font-mono);
        font-size: 10px;
    }

    .messages {
        display: flex;
        flex-direction: column;
        gap: 24px;
        min-height: 460px;
        max-height: 620px;
        overflow-y: auto;
        padding: 25px 20px;
    }

    .message {
        display: flex;
        align-items: flex-start;
        gap: 13px;
    }

    .message-avatar {
        display: grid;
        place-items: center;
        flex: none;
        width: 35px;
        height: 35px;
        color: var(--text-muted);
        border: 1px solid var(--border);
    }

    .message.assistant .message-avatar {
        color: var(--ai-accent);
        border-color: var(--ai-border);
        background: var(--ai-soft);
    }

    .message-content {
        min-width: 0;
    }

    .message-author {
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 1px;
        color: var(--ai-accent);
    }

    .message:not(.assistant) .message-author {
        color: var(--text-muted);
    }

    .message-content p {
        margin: 8px 0 0;
        color: var(--text);
        font-size: 14px;
        line-height: 1.7;
        overflow-wrap: anywhere;
    }

    /* Saisie */

    .chat-form {
        display: flex;
        gap: 10px;
        padding: 15px 20px;
        border-top: 1px solid var(--border);
    }

    .chat-form input {
        flex: 1;
        min-width: 0;
        padding: 13px 15px;
        border: 1px solid var(--border);
        outline: none;
        background: rgba(255, 255, 255, 0.035);
        color: var(--text-primary);
        font-family: var(--font-main);
        font-size: 14px;
    }

    .chat-form input:focus {
        border-color: var(--ai-accent);
    }

    .chat-form button {
        display: grid;
        place-items: center;
        width: 46px;
        flex: none;
        border: 0;
        background: var(--ai-accent);
        color: #171719;
        cursor: pointer;
        transition: opacity 0.2s;
    }

    .chat-form button:disabled {
        opacity: 0.35;
        cursor: not-allowed;
    }

    .chat-footer {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 7px;
        padding: 0 15px 16px;
        color: var(--text-muted);
        font-family: var(--font-mono);
        font-size: 9px;
        letter-spacing: 1px;
    }

    /* Signature */

    .signature {
        margin-top: 25px;
        text-align: center;
        color: var(--text-muted);
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 2px;
    }

    .signature span {
        color: #b99a61;
    }

    /* Adaptation mobile */

    @media (max-width: 600px) {
        .history-panel {
            width: 85vw;
            max-width: 360px;
            padding: 20px 15px;
        }
        .ai-header {
            align-items: flex-start;
            flex-direction: column;
            margin-bottom: 25px;
        }

        .providers {
            gap: 8px;
        }

        .provider {
            gap: 9px;
            padding: 12px 9px;
        }

        .provider-symbol {
            width: 32px;
            height: 32px;
            font-size: 15px;
        }

        .provider-info strong {
            font-size: 11px;
        }

        .messages {
            min-height: 300px;
            padding: 20px 14px;
        }

        .chat-form {
            padding: 12px;
        }
        .conversation-actions {
            align-items: stretch;
        }

        .history-button,
        .new-conversation-button {
            padding: 10px 9px;
            font-size: 9px;
        }
    }
</style>
