// Au démarrage, on reprend la préférence enregistrée
const saved = localStorage.getItem("shonsu-reduce-motion");

export const settings = $state({
    reduceMotion: saved === "true", // le localStorage ne stocke que du texte
});

/** Active ou désactive les animations, et retient le choix
 * @param {boolean} value */
export function setReduceMotion(value) {
    settings.reduceMotion = value;
    localStorage.setItem("shonsu-reduce-motion", String(value));
}