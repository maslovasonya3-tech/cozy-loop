import { useState } from "react";
import { useNavigate } from "react-router-dom";

import plusIcon from "../../assets/home/plus.svg";
import projectArrow from "../../assets/home/project_arrow.svg";
import { useApp } from "../../state/useApp.jsx";
import "./tools.css";

const toolCards = [
    {
        id: "calculator",
        title: "Калькулятор петель",
        description:
            "Помогает рассчитать количество набираемых петель для заданной ширины изделия"
    },
    {
        id: "patterns",
        title: "Узор",
        description: "Загружайте свои узоры, чтобы всегда иметь их под рукой"
    }
];

const labels = {
    title: "Дополнительные функции",
    createProject: "Создать проект",
    openTool: "Открыть функцию"
};

export default function Tools() {
    const navigate = useNavigate();
    const { startNewProjectDraft } = useApp();
    const [activeToolId, setActiveToolId] = useState(null);

    const handleCreateProject = () => {
        startNewProjectDraft();
        navigate("/projects/new");
    };

    const handleToolOpen = (toolId) => {
        setActiveToolId(toolId);

        setTimeout(() => {
            navigate(`/tools/${toolId}`);
        }, 180);
    };

    return (
        <div className="tools">
            <div className="tools__glow" />

            <div className="tools__content">
                <h1 className="tools__title">{labels.title}</h1>

                <div className="tools__cards">
                    {toolCards.map((tool) => (
                        <article
                            className={
                                activeToolId === tool.id
                                    ? "tools__card tools__card--active"
                                    : "tools__card"
                            }
                            key={tool.id}
                        >
                            <div className="tools__card-text">
                                <h2 className="tools__card-title">{tool.title}</h2>
                                <p className="tools__card-description">
                                    {tool.description}
                                </p>
                            </div>

                            <button
                                className="tools__card-arrow"
                                type="button"
                                onClick={() => handleToolOpen(tool.id)}
                                aria-label={labels.openTool}
                            >
                                <img src={projectArrow} alt="" />
                            </button>
                        </article>
                    ))}
                </div>
            </div>

            <button
                className="tools__fab tools__fab--dashboard"
                onClick={handleCreateProject}
                aria-label={labels.createProject}
            >
                <img src={plusIcon} alt="" />
            </button>
        </div>
    );
}
