import { API_URL, MESSAGES } from "../config/constants";
import { extractFilename } from "./filename";

// Downloaded file and its name
export interface Mp3File {
    blob: Blob;
    filename: string;
}

// Possible JSON error body from the server
interface ErrorBody {
    error?: string;
    message?: string;
}

// Reads the error text from the server response (JSON or plain text)
async function readError(response: Response): Promise<string> {
    const fallback = `სერვერის შეცდომა (${response.status})`;
    try {
        const text = (await response.text()).trim();
        if (response.headers.get("Content-Type")?.includes("application/json")) {
            const data: ErrorBody = JSON.parse(text);
            return data.error || data.message || fallback;
        }
        return text || fallback;
    } catch {
        return fallback;
    }
}

// Requests the MP3 from the server and returns the file with its name
export async function fetchMp3(videoUrl: string, signal?: AbortSignal): Promise<Mp3File> {
    const response = await fetch(`${API_URL}?url=${encodeURIComponent(videoUrl)}`, { signal });
    if (!response.ok) throw new Error(await readError(response));

    const blob = await response.blob();
    if (!blob.size) throw new Error(MESSAGES.emptyFile);

    return { blob, filename: extractFilename(response.headers.get("Content-Disposition")) };
}
