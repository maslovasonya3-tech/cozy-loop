import { Route, Routes, useLocation, useNavigate } from "react-router-dom";

import Home from "../screens/Home/Home";
import Projects from "../screens/Projects/Projects";
import Tools from "../screens/Tools/Tools";
import LoadingScreen from "../screens/LoadingScreen/LoadingScreen";
import NewProject from "../screens/NewProject/NewProject";
import NewStep from "../screens/NewStep/NewStep";
import ProjectDetails from "../screens/ProjectDetails/ProjectDetails";
import ToolLoopCalculator from "../screens/ToolLoopCalculator/ToolLoopCalculator";
import ToolPatterns from "../screens/ToolPatterns/ToolPatterns";
import NewPattern from "../screens/NewPattern/NewPattern";
import PatternViewer from "../screens/PatternViewer/PatternViewer";
import { StateWrapper } from "../components/StateWrapper/StateWrapper";

export default function Layout() {
    const location = useLocation();
    const navigate = useNavigate();

    const hideNav =
        location.pathname === "/" ||
        location.pathname.startsWith("/projects/new") ||
        /^\/projects\/[^/]+(\/edit(\/stage)?|$)/.test(location.pathname) ||
        (location.pathname !== "/tools/patterns/new" &&
            /^\/tools\/patterns\/[^/]+$/.test(location.pathname));
    const active = location.pathname.startsWith("/projects")
        ? "projects"
        : location.pathname.startsWith("/tools")
          ? "tools"
          : "home";

    const handleChange = (tab) => {
        navigate("/" + tab);
    };

    return (
        <div className={`app-shell ${active === "tools" ? "app-shell--tools" : ""}`}>
            <Routes>
                <Route path="/" element={<LoadingScreen />} />
                <Route path="/home" element={<Home />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:projectId" element={<ProjectDetails />} />
                <Route path="/projects/:projectId/edit" element={<NewProject />} />
                <Route path="/projects/:projectId/edit/stage" element={<NewStep />} />
                <Route path="/projects/new" element={<NewProject />} />
                <Route path="/projects/new/stage" element={<NewStep />} />
                <Route path="/tools" element={<Tools />} />
                <Route path="/tools/calculator" element={<ToolLoopCalculator />} />
                <Route path="/tools/patterns" element={<ToolPatterns />} />
                <Route path="/tools/patterns/new" element={<NewPattern />} />
                <Route path="/tools/patterns/:patternId" element={<PatternViewer />} />
            </Routes>

            {!hideNav && <StateWrapper active={active} onChange={handleChange} />}
        </div>
    );
}
