import { pb } from "./pocketbase.js";

// Adresse de l'image d'avatar du compte connecté (ou "" s'il n'y en a pas)
function getAvatarUrl() {
    const record = pb.authStore.record;
    return record?.avatar ? pb.files.getURL(record, record.avatar) : "";
}

// L'état de connexion, partagé avec les composants
export const auth = $state({
    isLoggedIn: pb.authStore.isValid,
    name: pb.authStore.record?.name ?? "",
    avatar: getAvatarUrl(),
});

// PocketBase nous prévient à chaque connexion ou déconnexion
pb.authStore.onChange(() => {
    auth.isLoggedIn = pb.authStore.isValid;
    auth.name = pb.authStore.record?.name ?? "";
    auth.avatar = getAvatarUrl();
});

/** Connexion avec e-mail et mot de passe
 * @param {string} email
 * @param {string} password */
export async function signIn(email, password) {
    await pb.collection("users").authWithPassword(email, password);
}

// Déconnexion : on oublie simplement le jeton
export function signOut() {
    pb.authStore.clear();
}