import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useApp } from "../../state/useApp.jsx";
import "./newStep.css";

const labels = {
    title: "\u041d\u043e\u0432\u044b\u0439 \u044d\u0442\u0430\u043f",
    basicInfo: "\u041e\u0441\u043d\u043e\u0432\u043d\u0430\u044f \u0438\u043d\u0444\u043e\u0440\u043c\u0430\u0446\u0438\u044f",
    name: "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435",
    rows: "\u041a\u043e\u043b\u0438\u0447\u0435\u0441\u0442\u0432\u043e \u0440\u044f\u0434\u043e\u0432",
    cancel: "\u043e\u0442\u043c\u0435\u043d\u0438\u0442\u044c",
    add: "\u0434\u043e\u0431\u0430\u0432\u0438\u0442\u044c"
};

export default function NewStep() {
    const navigate = useNavigate();
    const { projectId } = useParams();
    const { addDraftStage } = useApp();

    const [title, setTitle] = useState("");
    const [rows, setRows] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const returnPath = projectId ? `/projects/${projectId}/edit` : "/projects/new";

    const handleCancel = () => {
        navigate(returnPath);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);
        addDraftStage({ title, rows });

        setTimeout(() => {
            navigate(returnPath);
        }, 220);
    };

    return (
        <form className="new-step" onSubmit={handleSubmit}>
            <div className="new-step__glow" />

            <div className="new-step__content">
                <h1 className="new-step__title">{labels.title}</h1>

                <section className="new-step__section">
                    <h2 className="new-step__section-title">{labels.basicInfo}</h2>

                    <div className="new-step__field-shell">
                        <input
                            className="new-step__field"
                            type="text"
                            placeholder={labels.name}
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                        />
                    </div>

                    <div className="new-step__field-shell">
                        <input
                            className="new-step__field"
                            type="text"
                            inputMode="numeric"
                            placeholder={labels.rows}
                            value={rows}
                            onChange={(event) => setRows(event.target.value)}
                        />
                    </div>
                </section>

                <div className="new-step__actions">
                    <button
                        className="new-step__cancel"
                        type="button"
                        onClick={handleCancel}
                    >
                        <span>{labels.cancel}</span>
                    </button>

                    <button
                        className={
                            isSubmitting
                                ? "new-step__submit new-step__submit--submitting"
                                : "new-step__submit"
                        }
                        type="submit"
                        disabled={isSubmitting}
                    >
                        <span>{labels.add}</span>
                    </button>
                </div>
            </div>
        </form>
    );
}
