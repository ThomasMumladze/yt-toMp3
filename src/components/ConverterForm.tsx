import type { ComponentProps, RefObject } from "react";

interface ConverterFormProps {
    url: string;
    isLoading: boolean;
    inputRef: RefObject<HTMLInputElement | null>;
    onChange: (value: string) => void;
    onClear: () => void;
    onSubmit: NonNullable<ComponentProps<"form">["onSubmit"]>;
}

export default function ConverterForm({ url, isLoading, inputRef, onChange, onClear, onSubmit }: ConverterFormProps) {
    return (
        <form className="converter-form" onSubmit={onSubmit} noValidate>
            <div className="input-group">
                <label htmlFor="youtube-url" className="sr-only">
                    YouTube ბმული
                </label>
                <input
                    ref={inputRef}
                    id="youtube-url"
                    type="url"
                    className="url-input"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={url}
                    onChange={(e) => onChange(e.target.value)}
                    disabled={isLoading}
                    autoComplete="off"
                    spellCheck="false"
                />
                {/* გასუფთავების ღილაკი ჩანს მხოლოდ შევსებულ ველზე */}
                {url && !isLoading && (
                    <button type="button" className="clear-btn" onClick={onClear} aria-label="ველის გასუფთავება">
                        ×
                    </button>
                )}
            </div>

            <div className="actions-row">
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                    {isLoading ? "მუშავდება..." : "ჩამოტვირთვა"}
                </button>
            </div>
        </form>
    );
}
