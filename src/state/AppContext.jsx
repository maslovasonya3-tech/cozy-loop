import { useState } from "react";
import { AppContext } from "./context.js";
import { getProjectTotalRows } from "./projectMetrics.js";

function createEmptyProjectDraft() {
    return {
        title: "",
        description: "",
        tool: null,
        image: "",
        stages: []
    };
}

function createEmptyDraftMeta() {
    return {
        mode: "create",
        projectId: null
    };
}

export function AppProvider({ children }) {
    const [projects, setProjects] = useState([]);
    const [patterns, setPatterns] = useState([]);
    const [draftProject, setDraftProject] = useState(createEmptyProjectDraft());
    const [draftMeta, setDraftMeta] = useState(createEmptyDraftMeta());

    const updateDraftProject = (patch) => {
        setDraftProject((prevDraft) => ({
            ...prevDraft,
            ...patch
        }));
    };

    const resetDraftProject = () => {
        setDraftProject(createEmptyProjectDraft());
        setDraftMeta(createEmptyDraftMeta());
    };

    const startNewProjectDraft = () => {
        setDraftProject(createEmptyProjectDraft());
        setDraftMeta(createEmptyDraftMeta());
    };

    const startEditProjectDraft = (projectId) => {
        const project = projects.find((item) => String(item.id) === String(projectId));

        if (!project) {
            return;
        }

        setDraftProject({
            title: project.title || "",
            description: project.description || "",
            tool: project.tool || null,
            image: project.image || "",
            stages: project.stages || []
        });

        setDraftMeta({
            mode: "edit",
            projectId: project.id
        });
    };

    const addDraftStage = (stageData = {}) => {
        setDraftProject((prevDraft) => {
            const nextNumber = prevDraft.stages.length + 1;

            const newStage = {
                id: Date.now() + Math.random(),
                title: stageData.title?.trim() || "\u042d\u0442\u0430\u043f " + nextNumber,
                rows: stageData.rows?.trim() || ""
            };

            return {
                ...prevDraft,
                stages: [...prevDraft.stages, newStage]
            };
        });
    };

    const removeDraftStage = (stageId) => {
        setDraftProject((prevDraft) => ({
            ...prevDraft,
            stages: prevDraft.stages.filter((stage) => stage.id !== stageId)
        }));
    };

    const openProject = (projectId) => {
        setProjects((prevProjects) =>
            prevProjects.map((project) =>
                project.id === projectId
                    ? {
                          ...project,
                          lastOpenedAt: Date.now()
                      }
                    : project
            )
        );
    };

    const addProject = (projectData = {}) => {
        const createdAt = Date.now();

        setProjects((prevProjects) => {
            const nextNumber = prevProjects.length + 1;

            const newProject = {
                id: createdAt,
                title: projectData.title?.trim() || "\u041f\u0440\u043e\u0435\u043a\u0442 " + nextNumber,
                description: projectData.description?.trim() || "",
                tool: projectData.tool || null,
                image: projectData.image || "",
                stages: projectData.stages || [],
                knittedRows: projectData.knittedRows || 0,
                createdAt,
                lastOpenedAt: createdAt
            };

            return [...prevProjects, newProject];
        });

        resetDraftProject();
    };

    const updateProject = (projectId, projectData = {}) => {
        setProjects((prevProjects) =>
            prevProjects.map((project) =>
                project.id === projectId
                    ? {
                          ...project,
                          title: projectData.title?.trim() || project.title,
                          description: projectData.description?.trim() || "",
                          tool: projectData.tool || null,
                          image: projectData.image || "",
                          stages: projectData.stages || [],
                          knittedRows: Math.min(
                              project.knittedRows || 0,
                              getProjectTotalRows({
                                  ...project,
                                  stages: projectData.stages || []
                              })
                          )
                      }
                    : project
            )
        );

        resetDraftProject();
    };

    const updateProjectKnittedRows = (projectId, delta) => {
        setProjects((prevProjects) =>
            prevProjects.map((project) => {
                if (project.id !== projectId) {
                    return project;
                }

                const totalRows = getProjectTotalRows(project);
                const nextValue = (project.knittedRows || 0) + delta;

                return {
                    ...project,
                    knittedRows: Math.max(0, Math.min(totalRows, nextValue))
                };
            })
        );
    };

    const deleteProject = (projectId) => {
        setProjects((prevProjects) =>
            prevProjects.filter((project) => project.id !== projectId)
        );

        if (String(draftMeta.projectId) === String(projectId)) {
            resetDraftProject();
        }
    };

    const getProjectById = (projectId) => {
        return projects.find((project) => String(project.id) === String(projectId)) ?? null;
    };

    const addPattern = (patternData = {}) => {
        const createdAt = Date.now();
        const patternId = createdAt + Math.random();

        setPatterns((prevPatterns) => {
            const nextNumber = prevPatterns.length + 1;

            const newPattern = {
                id: patternId,
                title: patternData.title?.trim() || "\u0423\u0437\u043e\u0440 " + nextNumber,
                image: patternData.image || "",
                createdAt,
                lastOpenedAt: createdAt
            };

            return [...prevPatterns, newPattern];
        });

        return patternId;
    };

    const openPattern = (patternId) => {
        setPatterns((prevPatterns) =>
            prevPatterns.map((pattern) =>
                pattern.id === patternId
                    ? {
                          ...pattern,
                          lastOpenedAt: Date.now()
                      }
                    : pattern
            )
        );
    };

    const getPatternById = (patternId) => {
        return patterns.find((pattern) => String(pattern.id) === String(patternId)) ?? null;
    };

    const value = {
        projects,
        patterns,
        draftProject,
        draftMeta,
        updateDraftProject,
        resetDraftProject,
        startNewProjectDraft,
        startEditProjectDraft,
        addDraftStage,
        removeDraftStage,
        addProject,
        updateProject,
        updateProjectKnittedRows,
        deleteProject,
        openProject,
        getProjectById,
        addPattern,
        openPattern,
        getPatternById,
        hasProjects: projects.length > 0,
        hasPatterns: patterns.length > 0
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
