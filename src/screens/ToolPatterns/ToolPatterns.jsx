import { useState } from "react";
import { useNavigate } from "react-router-dom";

import backArrow from "../../assets/home/arrow_back.svg";
import sheetImage from "../../assets/home/sheet.png";
import plusIcon from "../../assets/home/plus.svg";
import fabArrow from "../../assets/home/arrow.png";
import { useApp } from "../../state/useApp.jsx";
import "./toolPatterns.css";

const labels = {
    back: "\u041d\u0430\u0437\u0430\u0434",
    title: "\u0423\u0437\u043e\u0440\u044b",
    empty: "\u0412\u044b \u0435\u0449\u0435 \u043d\u0435 \u0434\u043e\u0431\u0430\u0432\u0438\u043b\u0438\n\u043d\u0438 \u043e\u0434\u043d\u043e\u0433\u043e \u0443\u0437\u043e\u0440\u0430!",
    addPattern: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0443\u0437\u043e\u0440",
    view: "\u043f\u043e\u0441\u043c\u043e\u0442\u0440\u0435\u0442\u044c"
};

export default function ToolPatterns() {
    const navigate = useNavigate();
    const { patterns, hasPatterns, openPattern } = useApp();
    const [activePatternId, setActivePatternId] = useState(null);

    const handlePatternOpen = (patternId) => {
        setActivePatternId(patternId);
        openPattern(patternId);

        setTimeout(() => {
            navigate(`/tools/patterns/${patternId}`);
        }, 180);
    };

    if (!hasPatterns) {
        return (
            <div className="patterns">
                <div className="patterns__content">
                    <button
                        className="patterns__back"
                        type="button"
                        onClick={() => navigate("/tools")}
                        aria-label={labels.back}
                    >
                        <img src={backArrow} alt="" />
                    </button>

                    <div className="patterns__empty">
                        <img className="patterns__image" src={sheetImage} alt="" />
                        <p className="patterns__text">{labels.empty}</p>
                    </div>
                </div>

                <button
                    className="patterns__fab"
                    type="button"
                    onClick={() => navigate("/tools/patterns/new")}
                    aria-label={labels.addPattern}
                >
                    <img src={plusIcon} alt="" />
                </button>

                <img className="patterns__fab-arrow" src={fabArrow} alt="" />
            </div>
        );
    }

    return (
        <div className="patterns patterns--filled">
            <div className="patterns__glow" />

            <div className="patterns__content">
                <div className="patterns__header">
                    <button
                        className="patterns__back"
                        type="button"
                        onClick={() => navigate("/tools")}
                        aria-label={labels.back}
                    >
                        <img src={backArrow} alt="" />
                    </button>

                    <h1 className="patterns__title">{labels.title}</h1>
                </div>

                <div className="patterns__list">
                    {patterns.map((pattern) => {
                        const isActive = activePatternId === pattern.id;

                        return (
                            <button
                                className={
                                    isActive
                                        ? "patterns__card patterns__card--active"
                                        : "patterns__card"
                                }
                                key={pattern.id}
                                type="button"
                                onClick={() => handlePatternOpen(pattern.id)}
                            >
                                <span className="patterns__card-title">{pattern.title}</span>
                                <span className="patterns__card-action">{labels.view}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <button
                className="patterns__fab"
                type="button"
                onClick={() => navigate("/tools/patterns/new")}
                aria-label={labels.addPattern}
            >
                <img src={plusIcon} alt="" />
            </button>
        </div>
    );
}
