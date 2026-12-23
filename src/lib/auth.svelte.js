import { pb } from "./pocketbase.js";
import { DEMO_MODE } from "./config.js";

const DEMO_KEY = "shonsu-demo-session";

function getAvatarUrl() {
    const record = pb.authStore.record;
    return record?.avatar ? pb.files.getURL(record, record.avatar) : "";
}

// L'état de connexion, partagé avec les composants
export const auth = $state({
    isLoggedIn: DEMO_MODE ? localStorage.getItem(DEMO_KEY) === "true" : pb.authStore.isValid,
    name: DEMO_MODE ? "Pilote invité" : (pb.authStore.record?.name ?? ""),
    avatar: DEMO_MODE ? "" : getAvatarUrl(),
});

// Version normale : PocketBase nous prévient à chaque connexion ou déconnexion
pb.authStore.onChange(() => {
    if (DEMO_MODE) return;
    auth.isLoggedIn = pb.authStore.isValid;
    auth.name = pb.authStore.record?.name ?? "";
    auth.avatar = getAvatarUrl();
});

/** Connexion avec e-mail et mot de passe (version normale)
 * @param {string} email
 * @param {string} password */
export async function signIn(email, password) {
    await pb.collection("users").authWithPassword(email, password);
}

// Entrée en mode démo : pas de mot de passe
export function enterDemo() {
    localStorage.setItem(DEMO_KEY, "true");
    auth.isLoggedIn = true;
}

export function signOut() {
    if (DEMO_MODE) {
        localStorage.removeItem(DEMO_KEY);
        auth.isLoggedIn = false;
    } else {
        pb.authStore.clear();
    }
}