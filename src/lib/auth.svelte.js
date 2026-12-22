import { pb } from "./pocketbase.js";

// L'état de connexion, partagé avec les composants
export const auth = $state({
    isLoggedIn: pb.authStore.isValid, // déjà connecté depuis la dernière visite ?
    name: pb.authStore.record?.name ?? "",
});

// PocketBase nous prévient à chaque connexion ou déconnexion
pb.authStore.onChange(() => {
    auth.isLoggedIn = pb.authStore.isValid;
    auth.name = pb.authStore.record?.name ?? "";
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