function toRowsNumber(value) {
    const parsedValue = Number.parseInt(value, 10);
    return Number.isNaN(parsedValue) ? 0 : parsedValue;
}

export function getProjectTotalRows(project) {
    return (project.stages || []).reduce((total, stage) => {
        return total + toRowsNumber(stage.rows);
    }, 0);
}

export function getProjectKnittedRows(project) {
    return toRowsNumber(project.knittedRows);
}

export function getProjectProgress(project) {
    const totalRows = getProjectTotalRows(project);

    if (totalRows === 0) {
        return 0;
    }

    const knittedRows = getProjectKnittedRows(project);
    return Math.min(100, Math.round((knittedRows / totalRows) * 100));
}

export function isProjectCompleted(project) {
    const totalRows = getProjectTotalRows(project);

    if (totalRows === 0) {
        return false;
    }

    return getProjectKnittedRows(project) >= totalRows;
}
