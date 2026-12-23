import PocketBase from "pocketbase";

// PocketBase tourne sur la même machine que le dashboard.
// - en HTTPS (téléphone, via Tailscale) : port 8443
// - en HTTP (sur le PC) : port 8090
const { protocol, hostname } = window.location;
const port = protocol === "https:" ? 8443 : 8090;

export const pb = new PocketBase(`${protocol}//${hostname}:${port}`);