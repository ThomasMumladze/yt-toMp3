// სერვერის მისამართი
export const API_URL = "http://localhost:3001/mp3";

// სახელი, თუ სერვერმა ფაილის სახელი არ დააბრუნა
export const DEFAULT_FILENAME = "audio.mp3";

// აპლიკაციის მდგომარეობები
export const STATUS = Object.freeze({
    IDLE: "idle",
    LOADING: "loading",
    SUCCESS: "success",
    ERROR: "error",
});

// ყველა შეტყობინება ერთ ადგილას
export const MESSAGES = Object.freeze({
    emptyUrl: "გთხოვთ, შეიყვანოთ YouTube-ის ბმული.",
    emptyClipboard: "ბუფერი ცარიელია.",
    clipboardDenied: "ბუფერზე წვდომა ვერ მოხერხდა. ჩასვით ბმული ხელით.",
    emptyFile: "მიღებული ფაილი ცარიელია.",
    offline: "სერვერთან კავშირი ვერ მოხერხდა (node server.js ჩართულია?).",
    success: "ფაილი წარმატებით ჩამოიტვირთა!",
});
