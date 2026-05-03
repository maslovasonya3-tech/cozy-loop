import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import pic from "../../assets/home/pic.png";
import sheetImage from "../../assets/home/sheet.png";
import plusIcon from "../../assets/home/plus.svg";
import arrow from "../../assets/home/arrow.png";
import { useApp } from "../../state/useApp.jsx";
import {
    getProjectKnittedRows,
    getProjectProgress,
    isProjectCompleted
} from "../../state/projectMetrics.js";
import "./home.css";

const labels = {
    emptyTitle:
        "\u0412\u044b \u0435\u0449\u0451 \u043d\u0435 \u043d\u0430\u0447\u0430\u043b\u0438\n\u043d\u0438 \u043e\u0434\u043d\u043e\u0433\u043e \u043f\u0440\u043e\u0435\u043a\u0442\u0430!",
    statistics: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043a\u0430",
    completed: "\u0417\u0430\u043a\u043e\u043d\u0447\u0435\u043d\u043e",
    knittedRows: "\u0421\u0432\u044f\u0437\u0430\u043d\u043e \u0440\u044f\u0434\u043e\u0432",
    started: "\u041d\u0430\u0447\u0430\u0442\u043e",
    latest: "\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 \u043f\u0440\u043e\u0435\u043a\u0442\u044b:",
    continue: "\u043f\u0440\u043e\u0434\u043e\u043b\u0436\u0438\u0442\u044c",
    createProject: "\u0421\u043e\u0437\u0434\u0430\u0442\u044c \u043f\u0440\u043e\u0435\u043a\u0442"
};

export default function Home() {
    const navigate = useNavigate();
    const { hasProjects, projects, openProject, startNewProjectDraft } = useApp();
    const [activeProjectId, setActiveProjectId] = useState(null);

    const summary = useMemo(() => {
        const completedProjects = projects.filter(isProjectCompleted).length;
        const knittedRows = projects.reduce((total, project) => {
            return total + getProjectKnittedRows(project);
        }, 0);
        const startedProjects = projects.filter((project) => !isProjectCompleted(project)).length;
        const latestProjects = [...projects]
            .sort((firstProject, secondProject) => {
                return (secondProject.lastOpenedAt || 0) - (firstProject.lastOpenedAt || 0);
            })
            .slice(0, 2);

        return {
            completedProjects,
            knittedRows,
            startedProjects,
            latestProjects
        };
    }, [projects]);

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

    if (!hasProjects) {
        return (
            <div className="home">
                <div className="home__content">
                    <img className="home__illustration" src={pic} alt="" />

                    <p className="home__text">{labels.emptyTitle}</p>
                </div>

                <button
                    className="home__fab"
                    onClick={handleCreateProject}
                    aria-label={labels.createProject}
                >
                    <img src={plusIcon} alt="" />
                </button>

                <img className="home__fab-arrow" src={arrow} alt="" />
            </div>
        );
    }

    return (
        <div className="home home--filled">
            <div className="home__glow" />

            <div className="home__dashboard">
                <h1 className="home__title">{labels.statistics}</h1>

                <div className="home__stats">
                    <div className="home__stat-card home__stat-card--compact">
                        <span className="home__stat-label">{labels.completed}</span>
                        <span className="home__stat-value">
                            {summary.completedProjects}
                        </span>
                    </div>

                    <div className="home__stat-card home__stat-card--wide">
                        <span className="home__stat-label">{labels.knittedRows}</span>
                        <span className="home__stat-value">{summary.knittedRows}</span>
                    </div>

                    <div className="home__stat-card home__stat-card--compact">
                        <span className="home__stat-label">{labels.started}</span>
                        <span className="home__stat-value">{summary.startedProjects}</span>
                    </div>
                </div>

                <div className="home__latest">
                    <p className="home__latest-title">{labels.latest}</p>

                    <div className="home__continue-list">
                        {summary.latestProjects.map((project) => {
                            const progress = getProjectProgress(project);
                            const isActive = activeProjectId === project.id;

                            return (
                                <button
                                    className={
                                        isActive
                                            ? "home__continue-card home__continue-card--active"
                                            : "home__continue-card"
                                    }
                                    key={project.id}
                                    type="button"
                                    onClick={() => handleProjectOpen(project.id)}
                                >
                                    <img
                                        className="home__continue-image"
                                        src={project.image || sheetImage}
                                        alt=""
                                    />

                                    <span className="home__continue-text">
                                        {project.title} - {progress}%
                                    </span>

                                    <span className="home__continue-action">
                                        {labels.continue}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            <button
                className="home__fab home__fab--dashboard"
                onClick={handleCreateProject}
                aria-label={labels.createProject}
            >
                <img src={plusIcon} alt="" />
            </button>
        </div>
    );
}
