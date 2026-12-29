// Server address
export const API_URL = "http://localhost:3001/mp3";

// Fallback name if the server does not return a filename
export const DEFAULT_FILENAME = "audio.mp3";

// Application states
export const STATUS = {
    IDLE: "idle",
    LOADING: "loading",
    SUCCESS: "success",
    ERROR: "error",
} as const;

// "idle" | "loading" | "success" | "error"
export type Status = (typeof STATUS)[keyof typeof STATUS];

// All user-facing messages in one place
export const MESSAGES = {
    emptyUrl: "გთხოვთ, შეიყვანოთ YouTube-ის ბმული.",
    emptyClipboard: "ბუფერი ცარიელია.",
    clipboardDenied: "ბუფერზე წვდომა ვერ მოხერხდა. ჩასვით ბმული ხელით.",
    emptyFile: "მიღებული ფაილი ცარიელია.",
    offline: "სერვერთან კავშირი ვერ მოხერხდა (node server.js ჩართულია?).",
    success: "ფაილი წარმატებით ჩამოიტვირთა!",
} as const;
