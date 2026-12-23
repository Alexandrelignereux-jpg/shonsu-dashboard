import PocketBase from "pocketbase";

// PocketBase tourne sur la même machine que le dashboard, sur le port 8090.
// On réutilise l'adresse utilisée pour ouvrir le dashboard :
// - sur le PC : 127.0.0.1
// - sur le téléphone : l'adresse Tailscale du PC (100.x.x.x)
export const pb = new PocketBase(`http://${window.location.hostname}:8090`);