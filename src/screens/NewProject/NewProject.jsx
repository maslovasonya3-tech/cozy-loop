import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useApp } from "../../state/useApp.jsx";
import plusIcon from "../../assets/newProject/pinkplus.svg";
import trashIcon from "../../assets/newProject/trash.svg";
import "./newProject.css";

const labels = {
    title: "\u041d\u043e\u0432\u044b\u0439 \u043f\u0440\u043e\u0435\u043a\u0442",
    basicInfo: "\u041e\u0441\u043d\u043e\u0432\u043d\u0430\u044f \u0438\u043d\u0444\u043e\u0440\u043c\u0430\u0446\u0438\u044f",
    name: "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435",
    description: "\u041e\u043f\u0438\u0441\u0430\u043d\u0438\u0435",
    details: "\u0414\u0435\u0442\u0430\u043b\u0438",
    needles: "\u0441\u043f\u0438\u0446\u044b",
    hook: "\u043a\u0440\u044e\u0447\u043e\u043a",
    photo: "\u0424\u043e\u0442\u043e",
    stages: "\u042d\u0442\u0430\u043f\u044b \u0441\u043e\u0437\u0434\u0430\u043d\u0438\u044f",
    add: "\u0434\u043e\u0431\u0430\u0432\u0438\u0442\u044c",
    save: "\u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c"
};

export default function NewProject() {
    const navigate = useNavigate();
    const { projectId } = useParams();
    const fileInputRef = useRef(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const {
        draftProject,
        draftMeta,
        getProjectById,
        startEditProjectDraft,
        updateDraftProject,
        removeDraftStage,
        addProject,
        updateProject
    } = useApp();

    const isEditMode = Boolean(projectId);
    const hasStages = draftProject.stages.length > 0;
    const project = isEditMode ? getProjectById(projectId) : null;

    useEffect(() => {
        if (
            isEditMode &&
            project &&
            (draftMeta.mode !== "edit" || String(draftMeta.projectId) !== String(projectId))
        ) {
            startEditProjectDraft(projectId);
        }
    }, [draftMeta.mode, draftMeta.projectId, isEditMode, project, projectId, startEditProjectDraft]);

    const handleToolSelect = (value) => {
        updateDraftProject({
            tool: draftProject.tool === value ? null : value
        });
    };

    const handlePhotoClick = () => {
        fileInputRef.current?.click();
    };

    const handlePhotoChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            updateDraftProject({
                image: typeof reader.result === "string" ? reader.result : ""
            });
        };
        reader.readAsDataURL(file);
    };

    const handleStageAdd = () => {
        navigate(isEditMode ? `/projects/${projectId}/edit/stage` : "/projects/new/stage");
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);

        if (isEditMode && project) {
            updateProject(project.id, {
                ...draftProject,
                knittedRows: project.knittedRows
            });

            setTimeout(() => {
                navigate(`/projects/${project.id}`);
            }, 260);

            return;
        }

        addProject(draftProject);

        setTimeout(() => {
            navigate("/projects");
        }, 260);
    };

    return (
        <form className="new-project" onSubmit={handleSubmit}>
            <div className="new-project__glow" />

            <div className="new-project__scroll">
                <h1 className="new-project__title">{labels.title}</h1>

                <section className="new-project__section">
                    <h2 className="new-project__section-title">{labels.basicInfo}</h2>

                    <div className="new-project__field-shell">
                        <input
                            className="new-project__field"
                            type="text"
                            placeholder={labels.name}
                            value={draftProject.title}
                            onChange={(event) => {
                                updateDraftProject({ title: event.target.value });
                            }}
                        />
                    </div>

                    <div className="new-project__field-shell new-project__field-shell--textarea">
                        <textarea
                            className="new-project__field new-project__field--textarea"
                            placeholder={labels.description}
                            value={draftProject.description}
                            onChange={(event) => {
                                updateDraftProject({ description: event.target.value });
                            }}
                            rows="3"
                        />
                    </div>
                </section>

                <section className="new-project__section">
                    <h2 className="new-project__section-title">{labels.details}</h2>

                    <div className="new-project__tool-grid">
                        <button
                            className={
                                draftProject.tool === "needles"
                                    ? "new-project__tool new-project__tool--active"
                                    : "new-project__tool"
                            }
                            type="button"
                            onClick={() => handleToolSelect("needles")}
                        >
                            <span>{labels.needles}</span>
                        </button>

                        <button
                            className={
                                draftProject.tool === "hook"
                                    ? "new-project__tool new-project__tool--active"
                                    : "new-project__tool"
                            }
                            type="button"
                            onClick={() => handleToolSelect("hook")}
                        >
                            <span>{labels.hook}</span>
                        </button>
                    </div>
                </section>

                <section className="new-project__section">
                    <h2 className="new-project__section-title">{labels.photo}</h2>

                    <button
                        className="new-project__photo-card"
                        type="button"
                        onClick={handlePhotoClick}
                    >
                        {draftProject.image ? (
                            <img
                                className="new-project__photo-preview"
                                src={draftProject.image}
                                alt=""
                            />
                        ) : (
                            <img className="new-project__photo-plus" src={plusIcon} alt="" />
                        )}
                    </button>

                    <input
                        ref={fileInputRef}
                        className="new-project__photo-input"
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                    />
                </section>

                <section className="new-project__section">
                    <div className="new-project__section-header">
                        <h2 className="new-project__section-title">{labels.stages}</h2>

                        <button
                            className="new-project__stage-add"
                            type="button"
                            onClick={handleStageAdd}
                            aria-label="\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u044d\u0442\u0430\u043f"
                        >
                            <img src={plusIcon} alt="" />
                        </button>
                    </div>

                    {hasStages && (
                        <div className="new-project__stage-list">
                            {draftProject.stages.map((stage) => (
                                <div className="new-project__stage-card" key={stage.id}>
                                    <span>{stage.title}</span>

                                    <button
                                        className="new-project__stage-remove"
                                        type="button"
                                        onClick={() => removeDraftStage(stage.id)}
                                        aria-label="\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u044d\u0442\u0430\u043f"
                                    >
                                        <img src={trashIcon} alt="" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            <div className="new-project__footer">
                <button
                    className={
                        isSubmitting
                            ? "new-project__submit new-project__submit--submitting"
                            : "new-project__submit"
                    }
                    type="submit"
                    disabled={isSubmitting}
                >
                    <span>{isEditMode ? labels.save : labels.add}</span>
                </button>
            </div>
        </form>
    );
}
