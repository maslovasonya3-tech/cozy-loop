import { useState } from "react";
import { useNavigate } from "react-router-dom";

import pic from "../../assets/home/pic.png";
import sheetImage from "../../assets/home/sheet.png";
import plusIcon from "../../assets/home/plus.svg";
import fabArrow from "../../assets/home/arrow.png";
import projectArrow from "../../assets/home/project_arrow.svg";
import { useApp } from "../../state/useApp.jsx";
import {
    getProjectProgress,
    isProjectCompleted
} from "../../state/projectMetrics.js";
import "./projects.css";

const labels = {
    empty:
        "\u0412\u044b \u0435\u0449\u0451 \u043d\u0435 \u043d\u0430\u0447\u0430\u043b\u0438\n\u043d\u0438 \u043e\u0434\u043d\u043e\u0433\u043e \u043f\u0440\u043e\u0435\u043a\u0442\u0430!",
    title: "\u041f\u0440\u043e\u0435\u043a\u0442\u044b",
    createProject: "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u043f\u0440\u043e\u0435\u043a\u0442",
    continueProject: "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0440\u043e\u0435\u043a\u0442",
    completed: "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043d\u043e",
    inProgress: "\u0432 \u043f\u0440\u043e\u0446\u0435\u0441\u0441\u0435"
};

export default function Projects() {
    const navigate = useNavigate();
    const { projects, openProject, startNewProjectDraft } = useApp();
    const [activeProjectId, setActiveProjectId] = useState(null);

    const handleCreateProject = () => {
        startNewProjectDraft();
        navigate("/projects/new");
    };

    const handleProjectOpen = (projectId) => {
        setActiveProjectId(projectId);
        openProject(projectId);

        setTimeout(() => {
            navigate(`/projects/${projectId}`);
        }, 180);
    };

    if (projects.length === 0) {
        return (
            <div className="projects">
                <div className="projects__content">
                    <img className="projects__illustration" src={pic} alt="" />

                    <p className="projects__text">{labels.empty}</p>
                </div>

                <button
                    className="projects__fab"
                    onClick={handleCreateProject}
                    aria-label={labels.createProject}
                >
                    <img src={plusIcon} alt="" />
                </button>

                <img className="projects__fab-arrow" src={fabArrow} alt="" />
            </div>
        );
    }

    return (
        <div className="projects projects--filled">
            <div className="projects__glow" />

            <div className="projects__dashboard">
                <div className="projects__heading">
                    <h1 className="projects__title">{labels.title}</h1>
                    <span className="projects__count">{projects.length}</span>
                </div>

                <div className="projects__cards">
                    {projects.map((project) => {
                        const progress = getProjectProgress(project);
                        const status = isProjectCompleted(project)
                            ? labels.completed
                            : labels.inProgress;
                        const isActive = activeProjectId === project.id;

                        return (
                            <article
                                className={
                                    isActive
                                        ? "projects__card projects__card--active"
                                        : "projects__card"
                                }
                                key={project.id}
                            >
                                <img
                                    className="projects__card-image"
                                    src={project.image || sheetImage}
                                    alt=""
                                />

                                <div className="projects__card-info">
                                    <h2 className="projects__card-title">{project.title}</h2>
                                    <p className="projects__card-status">
                                        {status} - {progress}%
                                    </p>
                                </div>

                                <button
                                    className="projects__card-arrow"
                                    type="button"
                                    onClick={() => handleProjectOpen(project.id)}
                                    aria-label={labels.continueProject}
                                >
                                    <img src={projectArrow} alt="" />
                                </button>
                            </article>
                        );
                    })}
                </div>
            </div>

            <button
                className="projects__fab projects__fab--dashboard"
                onClick={handleCreateProject}
                aria-label={labels.createProject}
            >
                <img src={plusIcon} alt="" />
            </button>
        </div>
    );
}
