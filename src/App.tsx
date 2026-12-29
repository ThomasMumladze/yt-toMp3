import "./App.css";
import ConverterForm from "./components/ConverterForm";
import Feedback from "./components/Feedback";
import VinylDisc from "./components/VinylDisc";
import { STATUS } from "./config/constants";
import { useConverter } from "./hooks/useConverter";

// მთავარი გვერდი: მხოლოდ აწყობს კომპონენტებს
export default function App() {
    const { url, status, message, filename, inputRef, changeUrl, paste, clear, download } = useConverter();

    return (
        <main className="app-shell">
            {/* ფონის დეკორატიული ნათება */}
            <div className="ambient-glow ambient-glow--one" aria-hidden="true" />
            <div className="ambient-glow ambient-glow--two" aria-hidden="true" />

            <section className="converter-card" aria-label="YouTube MP3 კონვერტერი">
                <header className="card-header">
                    <VinylDisc status={status} />
                    <h1 className="card-title">YouTube → MP3</h1>
                    <p className="card-subtitle">ჩასვით ვიდეოს ბმული და ჩამოტვირთეთ აუდიო ფაილი</p>
                </header>

                <ConverterForm
                    url={url}
                    isLoading={status === STATUS.LOADING}
                    inputRef={inputRef}
                    onChange={changeUrl}
                    onClear={clear}
                    onSubmit={download}
                />
                <Feedback status={status} message={message} filename={filename} />
            </section>
        </main>
    );
}
