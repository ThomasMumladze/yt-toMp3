import { useCallback, useEffect, useRef, useState } from "react";
import { MESSAGES, STATUS } from "../config/constants";
import { fetchMp3 } from "../utils/api";
import { saveBlob } from "../utils/download";

const INITIAL = { status: STATUS.IDLE, message: "", filename: "" };

// კონვერტერის მთელი ლოგიკა
export function useConverter() {
    const [url, setUrl] = useState("");
    const [state, setState] = useState(INITIAL); // სტატუსი ერთ ობიექტში
    const inputRef = useRef(null);
    const requestRef = useRef(null); // მიმდინარე მოთხოვნა

    // კომპონენტის დახურვისას მოთხოვნას ვაუქმებთ
    useEffect(() => () => requestRef.current?.abort(), []);

    const showError = useCallback((message) => {
        setState({ ...INITIAL, status: STATUS.ERROR, message });
        inputRef.current?.focus();
    }, []);

    // აკრეფისას ძველი შეცდომა ქრება
    const changeUrl = useCallback((value) => {
        setUrl(value);
        setState((prev) => (prev.status === STATUS.ERROR ? INITIAL : prev));
    }, []);

    // ბმულის ჩასმა ბუფერიდან
    const paste = useCallback(async () => {
        try {
            const text = (await navigator.clipboard.readText()).trim();
            if (!text) return showError(MESSAGES.emptyClipboard);
            setUrl(text);
            setState(INITIAL);
            inputRef.current?.focus();
        } catch {
            showError(MESSAGES.clipboardDenied);
        }
    }, [showError]);

    // ველის გასუფთავება
    const clear = useCallback(() => {
        setUrl("");
        setState(INITIAL);
        inputRef.current?.focus();
    }, []);

    // ფორმის გაგზავნა და ფაილის ჩამოტვირთვა
    const download = useCallback(
        async (event) => {
            event.preventDefault();
            const videoUrl = url.trim();
            if (!videoUrl) return showError(MESSAGES.emptyUrl);

            requestRef.current = new AbortController();
            setState({ ...INITIAL, status: STATUS.LOADING });

            try {
                const { blob, filename } = await fetchMp3(videoUrl, requestRef.current.signal);
                saveBlob(blob, filename);
                setState({ status: STATUS.SUCCESS, message: MESSAGES.success, filename });
            } catch (error) {
                if (error.name === "AbortError") return;
                // TypeError ნიშნავს, რომ სერვერამდე ვერ მივაღწიეთ
                showError(error instanceof TypeError ? MESSAGES.offline : error.message);
            }
        },
        [url, showError],
    );

    return { url, ...state, inputRef, changeUrl, paste, clear, download };
}
