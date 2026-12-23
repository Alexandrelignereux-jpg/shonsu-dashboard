import express from "express";
import { requireAuth } from "./auth.js";
import { listCalendarEvents } from "./calendar/ical.js";

const PORT = 3001;
const app = express();

// Une route ouverte, juste pour vérifier que le serveur tourne
app.get("/api/health", (request, response) => {
    response.json({ status: "SHONSU CORE en ligne" });
});

// Toutes les routes écrites en dessous exigent d'être connecté
app.use("/api", requireAuth);

app.get("/api/calendar/events", async (request, response) => {
    response.json(await listCalendarEvents());
});

// Si une route plante, on répond proprement au lieu de tout arrêter.
// Le détail reste dans le terminal, il ne part pas vers le navigateur.
/** @type {import("express").ErrorRequestHandler} */
const handleError = (error, request, response, next) => {
    console.error("Erreur :", error.message);
    response.status(500).json({ error: "SHONSU CORE a rencontré un problème." });
};
app.use(handleError);

// 127.0.0.1 : seul ce PC peut parler directement au serveur
app.listen(PORT, "127.0.0.1", () => {
    console.log(`SHONSU CORE en ligne sur http://127.0.0.1:${PORT}`);
});