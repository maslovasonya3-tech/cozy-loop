import homeWhite from "../../assets/home/home_white.svg";
import homeGrey from "../../assets/home/home_grey.svg";

import folderWhite from "../../assets/home/projects_white.svg";
import folderGrey from "../../assets/home/projects_grey.svg";

import toolsWhite from "../../assets/home/tools_white.svg";
import toolsGrey from "../../assets/home/tools_grey.svg";

import "./style.css";

const labels = {
    home: "\u0433\u043b\u0430\u0432\u043d\u0430\u044f",
    projects: "\u043f\u0440\u043e\u0435\u043a\u0442\u044b",
    tools: "\u0444\u0443\u043d\u043a\u0446\u0438\u0438"
};

export function StateWrapper({ active, onChange }) {
    return (
        <div className={`state-wrapper ${active}`}>
            <div className="state-wrapper__frame">
                <div className="state-wrapper__item" onClick={() => onChange("home")}>
                    <img src={active === "home" ? homeWhite : homeGrey} alt="" />
                    <span>{labels.home}</span>
                </div>

                <div className="state-wrapper__item" onClick={() => onChange("projects")}>
                    <img
                        src={active === "projects" ? folderWhite : folderGrey}
                        alt=""
                    />
                    <span>{labels.projects}</span>
                </div>

                <div className="state-wrapper__item" onClick={() => onChange("tools")}>
                    <img src={active === "tools" ? toolsWhite : toolsGrey} alt="" />
                    <span>{labels.tools}</span>
                </div>
            </div>

            <div className="state-wrapper__indicator" />
        </div>
    );
}
