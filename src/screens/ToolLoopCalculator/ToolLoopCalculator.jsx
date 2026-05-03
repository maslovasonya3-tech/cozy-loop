import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import backArrow from "../../assets/home/arrow_back.svg";
import "./toolPages.css";

const labels = {
    back: "\u041d\u0430\u0437\u0430\u0434",
    title: "\u041a\u0430\u043b\u044c\u043a\u0443\u043b\u044f\u0442\u043e\u0440 \u043f\u0435\u0442\u0435\u043b\u044c",
    section: "\u0414\u0430\u043d\u043d\u044b\u0435",
    density: "\u041f\u043b\u043e\u0442\u043d\u043e\u0441\u0442\u044c (\u043a\u043e\u043b-\u0432\u043e \u043f\u0435\u0442\u0435\u043b\u044c \u0432 10 \u0441\u043c.)",
    width: "\u0416\u0435\u043b\u0430\u0435\u043c\u0430\u044f \u0448\u0438\u0440\u0438\u043d\u0430 (\u0432 \u0441\u043c.)",
    calculate: "\u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044c",
    result: "\u0412\u0430\u043c \u043d\u0443\u0436\u043d\u043e\n\u043d\u0430\u0431\u0440\u0430\u0442\u044c {count} \u043f\u0435\u0442\u0435\u043b\u044c!"
};

export default function ToolLoopCalculator() {
    const navigate = useNavigate();
    const [density, setDensity] = useState("");
    const [width, setWidth] = useState("");
    const [isPressed, setIsPressed] = useState(false);
    const [hasCalculated, setHasCalculated] = useState(false);

    const calculatedLoops = useMemo(() => {
        const densityValue = Number.parseFloat(density.replace(",", "."));
        const widthValue = Number.parseFloat(width.replace(",", "."));

        if (!Number.isFinite(densityValue) || !Number.isFinite(widthValue)) {
            return null;
        }

        if (densityValue <= 0 || widthValue <= 0) {
            return null;
        }

        return Math.round((densityValue / 10) * widthValue);
    }, [density, width]);

    const canCalculate = calculatedLoops !== null;

    const handleCalculate = () => {
        if (!canCalculate) {
            return;
        }

        setIsPressed(true);

        setTimeout(() => {
            setIsPressed(false);
            setHasCalculated(true);
        }, 180);
    };

    return (
        <div className="tool-page">
            <div className="tool-page__glow" />

            <div className="tool-page__content tool-page__content--calculator">
                <div className="tool-page__header">
                    <button
                        className="tool-page__back"
                        type="button"
                        onClick={() => navigate("/tools")}
                        aria-label={labels.back}
                    >
                        <img src={backArrow} alt="" />
                    </button>

                    <h1 className="tool-page__title">{labels.title}</h1>
                </div>

                <p className="tool-page__section-title">{labels.section}</p>

                <div className="tool-page__fields">
                    <label className="tool-page__field">
                        <input
                            className="tool-page__input"
                            type="text"
                            inputMode="decimal"
                            value={density}
                            onChange={(event) => setDensity(event.target.value)}
                            placeholder={labels.density}
                        />
                    </label>

                    <label className="tool-page__field">
                        <input
                            className="tool-page__input"
                            type="text"
                            inputMode="decimal"
                            value={width}
                            onChange={(event) => setWidth(event.target.value)}
                            placeholder={labels.width}
                        />
                    </label>
                </div>

                <button
                    className={
                        isPressed
                            ? "tool-page__calculate tool-page__calculate--pressed"
                            : "tool-page__calculate"
                    }
                    type="button"
                    onClick={handleCalculate}
                    disabled={!canCalculate}
                >
                    {labels.calculate}
                </button>

                {hasCalculated && calculatedLoops !== null && (
                    <p className="tool-page__result">
                        {labels.result.replace("{count}", String(calculatedLoops))}
                    </p>
                )}
            </div>
        </div>
    );
}
