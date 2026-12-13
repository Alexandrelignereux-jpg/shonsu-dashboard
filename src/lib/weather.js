// Coordonnées de Landaul (56690)
const LATITUDE = 47.7483;
const LONGITUDE = -3.077;

// L'API renvoie un "code météo" (un nombre). On le traduit en texte.
/** @param {number} code */
function describe(code) {
    if (code === 0) return "Ciel dégagé";
    if (code <= 3) return "Nuageux";
    if (code <= 48) return "Brouillard";
    if (code <= 57) return "Bruine";
    if (code <= 67) return "Pluie";
    if (code <= 77) return "Neige";
    if (code <= 82) return "Averses";
    if (code <= 86) return "Averses de neige";
    return "Orage";
}

// async = cette fonction prend du temps (elle attend une réponse d'internet)
export async function getWeather() {
    const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${LATITUDE}&longitude=${LONGITUDE}` +
        `&current=temperature_2m,weather_code&timezone=Europe%2FParis`;

    const response = await fetch(url); // 1. on envoie la demande et on attend
    if (!response.ok) throw new Error("Météo indisponible"); // 2. le serveur a-t-il bien répondu ?

    const data = await response.json(); // 3. on transforme la réponse en objet JavaScript

    return {
        temperature: Math.round(data.current.temperature_2m),
        description: describe(data.current.weather_code),
    };
}