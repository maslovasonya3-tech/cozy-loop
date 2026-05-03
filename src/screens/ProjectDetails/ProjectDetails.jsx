import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

import backArrow from "../../assets/home/arrow_back.svg";
import trashIcon from "../../assets/newProject/trash.svg";
import { useApp } from "../../state/useApp.jsx";
import {
    getProjectKnittedRows,
    getProjectProgress,
    getProjectTotalRows
} from "../../state/projectMetrics.js";
import "./projectDetails.css";

const labels = {
    edit: "\u0420\u0435\u0434\u0430\u043a\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c",
    progress: "\u041f\u0440\u043e\u0433\u0440\u0435\u0441\u0441",
    remaining: "\u041e\u0441\u0442\u0430\u043b\u043e\u0441\u044c \u0440\u044f\u0434\u043e\u0432",
    counter: "\u0421\u0447\u0451\u0442\u0447\u0438\u043a \u0440\u044f\u0434\u043e\u0432",
    delete: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u043f\u0440\u043e\u0435\u043a\u0442"
};

export default function ProjectDetails() {
    const navigate = useNavigate();
    const { projectId } = useParams();
    const {
        getProjectById,
        openProject,
        startEditProjectDraft,
        updateProjectKnittedRows,
        deleteProject
    } = useApp();
    const hasMarkedOpenRef = useRef(false);

    const project = getProjectById(projectId);

    useEffect(() => {
        if (project && !hasMarkedOpenRef.current) {
            hasMarkedOpenRef.current = true;
            openProject(project.id);
        }
    }, [project, openProject]);

    if (!project) {
        return (
            <div className="project-details">
                <div className="project-details__glow" />
            </div>
        );
    }

    const knittedRows = getProjectKnittedRows(project);
    const totalRows = getProjectTotalRows(project);
    const progress = getProjectProgress(project);
    const remainingRows = Math.max(totalRows - knittedRows, 0);

    const handleBack = () => {
        navigate("/projects");
    };

    const handleEdit = () => {
        startEditProjectDraft(project.id);
        navigate(`/projects/${project.id}/edit`);
    };

    const handleDelete = () => {
        deleteProject(project.id);
        navigate("/projects");
    };

    return (
        <div className="project-details">
            <div className="project-details__glow" />

            <div className="project-details__content">
                <div className="project-details__header">
                    <button
                        className="project-details__back"
                        type="button"
                        onClick={handleBack}
                        aria-label="Назад"
                    >
                        <img src={backArrow} alt="" />
                    </button>

                    <h1 className="project-details__title">{project.title}</h1>

                    <button
                        className="project-details__edit"
                        type="button"
                        onClick={handleEdit}
                    >
                        {labels.edit}
                    </button>
                </div>

                <section className="project-details__progress-section">
                    <p className="project-details__progress-text">
                        {labels.progress} - {progress}%
                    </p>

                    <div className="project-details__progress-bar">
                        <div
                            className="project-details__progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <p className="project-details__remaining-text">
                        {labels.remaining}: {remainingRows}
                    </p>
                </section>

                <section className="project-details__counter-section">
                    <h2 className="project-details__section-title">{labels.counter}</h2>

                    <div className="project-details__counter-card">
                        <div className="project-details__counter-value">
                            <span className="project-details__counter-current">
                                {knittedRows}
                            </span>
                            <span className="project-details__counter-total">
                                {totalRows}
                            </span>
                        </div>

                        <div className="project-details__counter-actions">
                            <button
                                className="project-details__counter-button project-details__counter-button--minus"
                                type="button"
                                onClick={() => updateProjectKnittedRows(project.id, -1)}
                            >
                                <span>-</span>
                            </button>

                            <button
                                className="project-details__counter-button project-details__counter-button--plus"
                                type="button"
                                onClick={() => updateProjectKnittedRows(project.id, 1)}
                            >
                                <span>+</span>
                            </button>
                        </div>
                    </div>
                </section>

                <button
                    className="project-details__delete"
                    type="button"
                    onClick={handleDelete}
                >
                    <span>{labels.delete}</span>
                    <img src={trashIcon} alt="" />
                </button>
            </div>
        </div>
    );
}
