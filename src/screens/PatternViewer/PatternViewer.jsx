import { Navigate, useNavigate, useParams } from "react-router-dom";

import backArrow from "../../assets/home/arrow_back.svg";
import { useApp } from "../../state/useApp.jsx";
import "./patternViewer.css";

const labels = {
    back: "\u041d\u0430\u0437\u0430\u0434",
    fallback: "\u0423\u0437\u043e\u0440"
};

export default function PatternViewer() {
    const navigate = useNavigate();
    const { patternId } = useParams();
    const { getPatternById } = useApp();
    const pattern = getPatternById(patternId);

    if (!pattern) {
        return <Navigate to="/tools/patterns" replace />;
    }

    return (
        <div className="pattern-viewer">
            <div className="pattern-viewer__glow" />

            <div className="pattern-viewer__content">
                <div className="pattern-viewer__header">
                    <button
                        className="pattern-viewer__back"
                        type="button"
                        onClick={() => navigate("/tools/patterns")}
                        aria-label={labels.back}
                    >
                        <img src={backArrow} alt="" />
                    </button>

                    <h1 className="pattern-viewer__title">
                        {pattern.title || labels.fallback}
                    </h1>
                </div>

                <div className="pattern-viewer__image-shell">
                    <img className="pattern-viewer__image" src={pattern.image} alt="" />
                </div>
            </div>
        </div>
    );
}
