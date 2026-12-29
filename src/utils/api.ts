import { API_URL, MESSAGES } from "../config/constants";
import { extractFilename } from "./filename";

// კითხულობს შეცდომის ტექსტს სერვერის პასუხიდან (JSON ან ტექსტი)
async function readError(response) {
    const fallback = `სერვერის შეცდომა (${response.status})`;
    try {
        const text = (await response.text()).trim();
        if (response.headers.get("Content-Type")?.includes("application/json")) {
            const data = JSON.parse(text);
            return data.error || data.message || fallback;
        }
        return text || fallback;
    } catch {
        return fallback;
    }
}

// სთხოვს სერვერს MP3-ს და აბრუნებს ფაილს სახელით
export async function fetchMp3(videoUrl, signal) {
    const response = await fetch(`${API_URL}?url=${encodeURIComponent(videoUrl)}`, { signal });
    if (!response.ok) throw new Error(await readError(response));

    const blob = await response.blob();
    if (!blob.size) throw new Error(MESSAGES.emptyFile);

    return { blob, filename: extractFilename(response.headers.get("Content-Disposition")) };
}
