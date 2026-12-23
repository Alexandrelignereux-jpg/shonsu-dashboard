import { pb } from "../pocketbase.js";

/** @typedef {import("../games.svelte.js").Game} Game */

/** @param {import("pocketbase").RecordModel} record
 * @returns {Game} */
function toGame(record) {
    return {
        id: record.id,
        name: record.name,
        platform: record.platform,
        launchUrl: record.launch_url,
        cover: record.cover ? pb.files.getURL(record, record.cover) : "",
        status: record.status,
    };
}

export async function list() {
    const records = await pb.collection("games").getFullList({ sort: "name" });
    return records.map(toGame);
}

/** @param {FormData} formData */
export async function create(formData) {
    const cover = formData.get("cover");
    if (cover instanceof File && cover.size === 0) {
        formData.delete("cover");
    }
    const record = await pb.collection("games").create(formData);
    return toGame(record);
}

/** @param {string} id
 * @param {string} status */
export async function setStatus(id, status) {
    await pb.collection("games").update(id, { status: status });
}