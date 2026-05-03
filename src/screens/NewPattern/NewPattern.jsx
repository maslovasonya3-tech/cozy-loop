import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import backArrow from "../../assets/home/arrow_back.svg";
import plusIcon from "../../assets/newProject/pinkplus.svg";
import { useApp } from "../../state/useApp.jsx";
import "./newPattern.css";

const labels = {
    back: "\u041d\u0430\u0437\u0430\u0434",
    title: "\u041d\u043e\u0432\u044b\u0439 \u0443\u0437\u043e\u0440",
    subtitle: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0441\u0432\u043e\u0439 \u0443\u0437\u043e\u0440",
    upload: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044c \u0443\u0437\u043e\u0440",
    name: "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435"
};

export default function NewPattern() {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const saveTimeoutRef = useRef(null);
    const [patternImage, setPatternImage] = useState("");
    const [patternTitle, setPatternTitle] = useState("");
    const { addPattern } = useApp();

    useEffect(() => {
        if (!patternImage || !patternTitle.trim()) {
            return undefined;
        }

        saveTimeoutRef.current = setTimeout(() => {
            addPattern({
                title: patternTitle,
                image: patternImage
            });
            navigate("/tools/patterns");
        }, 380);

        return () => {
            if (saveTimeoutRef.current) {
                clearTimeout(saveTimeoutRef.current);
            }
        };
    }, [addPattern, navigate, patternImage, patternTitle]);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            setPatternImage(typeof reader.result === "string" ? reader.result : "");
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="new-pattern">
            <div className="new-pattern__glow" />

            <div className="new-pattern__content">
                <div className="new-pattern__header">
                    <button
                        className="new-pattern__back"
                        type="button"
                        onClick={() => navigate("/tools/patterns")}
                        aria-label={labels.back}
                    >
                        <img src={backArrow} alt="" />
                    </button>

                    <h1 className="new-pattern__title">{labels.title}</h1>
                </div>

                <p className="new-pattern__subtitle">{labels.subtitle}</p>

                <button
                    className="new-pattern__upload-card"
                    type="button"
                    onClick={handleUploadClick}
                    aria-label={labels.upload}
                >
                    {patternImage ? (
                        <img
                            className="new-pattern__preview"
                            src={patternImage}
                            alt=""
                        />
                    ) : (
                        <img className="new-pattern__plus" src={plusIcon} alt="" />
                    )}
                </button>

                <input
                    ref={fileInputRef}
                    className="new-pattern__input"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                />

                {patternImage && (
                    <div className="new-pattern__name-block">
                        <p className="new-pattern__field-label">{labels.name}</p>

                        <div className="new-pattern__field-shell">
                            <input
                                className="new-pattern__field"
                                type="text"
                                placeholder={labels.name}
                                value={patternTitle}
                                onChange={(event) => setPatternTitle(event.target.value)}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
