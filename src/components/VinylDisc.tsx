import { memo } from "react";
import { STATUS } from "../config/constants";

// ფირფიტის ანიმაცია; memo აკრეფისას ზედმეტ რენდერს აჩერებს
function VinylDisc({ status }) {
    const modifier =
        status === STATUS.LOADING ? "vinyl-wrapper--spinning" : status === STATUS.SUCCESS ? "vinyl-wrapper--success" : "";

    return (
        <div className={`vinyl-wrapper ${modifier}`} aria-hidden="true">
            <div className="vinyl-disc">
                <div className="vinyl-grooves" />
                <div className="vinyl-label">
                    <span className="vinyl-hole" />
                </div>
            </div>
        </div>
    );
}

export default memo(VinylDisc);
