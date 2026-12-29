import { memo } from "react";
import { STATUS } from "../config/constants";

// ჩატვირთვის, წარმატების და შეცდომის შეტყობინებები
function Feedback({ status, message, filename }) {
    return (
        <div
            className={`feedback-region ${status !== STATUS.IDLE ? "feedback-region--visible" : ""}`}
            role="status"
            aria-live="polite"
        >
            {status === STATUS.LOADING && (
                <div className="feedback-box feedback-box--loading">
                    {/* ექვალაიზერის 5 ზოლი */}
                    <div className="equalizer" aria-hidden="true">
                        {Array.from({ length: 5 }, (_, i) => (
                            <span key={i} className="eq-bar" />
                        ))}
                    </div>
                    <span className="feedback-text">მუშავდება...</span>
                </div>
            )}

            {status === STATUS.SUCCESS && (
                <div className="feedback-box feedback-box--success">
                    <span className="status-icon" aria-hidden="true">
                        ✓
                    </span>
                    <div className="feedback-content">
                        <span className="feedback-text">{message}</span>
                        <span className="feedback-filename" title={filename}>
                            {filename}
                        </span>
                    </div>
                </div>
            )}

            {status === STATUS.ERROR && (
                <div className="feedback-box feedback-box--error">
                    <span className="status-icon" aria-hidden="true">
                        !
                    </span>
                    <span className="feedback-text">{message}</span>
                </div>
            )}
        </div>
    );
}

export default memo(Feedback);
