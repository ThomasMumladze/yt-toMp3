import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from "react";
import { MESSAGES, STATUS, type Status } from "../config/constants";
import { fetchMp3 } from "../utils/api";
import { saveBlob } from "../utils/download";

// Shape of the converter state
interface ConverterState {
    status: Status;
    message: string;
    filename: string;
}

const INITIAL: ConverterState = { status: STATUS.IDLE, message: "", filename: "" };

// All converter logic
export function useConverter() {
    const [url, setUrl] = useState("");
    const [state, setState] = useState<ConverterState>(INITIAL); // status in one object
    const inputRef = useRef<HTMLInputElement>(null);
    const requestRef = useRef<AbortController | null>(null); // current request

    // Abort the request when the component unmounts
    useEffect(() => () => requestRef.current?.abort(), []);

    const showError = useCallback((message: string) => {
        setState({ ...INITIAL, status: STATUS.ERROR, message });
        inputRef.current?.focus();
    }, []);

    // Typing clears the previous error
    const changeUrl = useCallback((value: string) => {
        setUrl(value);
        setState((prev) => (prev.status === STATUS.ERROR ? INITIAL : prev));
    }, []);

    // Paste the link from the clipboard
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

    // Clear the input
    const clear = useCallback(() => {
        setUrl("");
        setState(INITIAL);
        inputRef.current?.focus();
    }, []);

    // Submit the form and download the file
    const download = useCallback(
        async (event: SyntheticEvent) => {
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
                if (!(error instanceof Error)) return showError(String(error));
                if (error.name === "AbortError") return;
                // TypeError means the server could not be reached
                showError(error instanceof TypeError ? MESSAGES.offline : error.message);
            }
        },
        [url, showError],
    );

    return { url, ...state, inputRef, changeUrl, paste, clear, download };
}
