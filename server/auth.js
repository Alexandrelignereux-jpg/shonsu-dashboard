const POCKETBASE_URL = "http://127.0.0.1:8090";

/** Le videur : laisse passer seulement les personnes connectées au dashboard.
 * Il demande à PocketBase si le jeton reçu est encore valable.
 * @type {import("express").RequestHandler} */
export async function requireAuth(request, response, next) {
    const token = request.headers.authorization;
    if (!token) {
        response.status(401).json({ error: "Connexion requise." });
        return;
    }

    const check = await fetch(
        `${POCKETBASE_URL}/api/collections/users/auth-refresh`,
        { method: "POST", headers: { Authorization: token } },
    );
    if (!check.ok) {
        response.status(401).json({ error: "Session expirée." });
        return;
    }

    next(); // tout est bon : on passe à la suite
}