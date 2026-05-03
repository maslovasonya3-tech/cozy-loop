import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./loadingScreen.css";

import logo from "../../assets/LoadingScreen/logo.svg";

const subtitle = "\u0442\u0432\u043e\u0439 \u043f\u043e\u043c\u043e\u0449\u043d\u0438\u043a \u0432 \u0432\u044f\u0437\u0430\u043d\u0438\u0438";

export default function LoadingScreen() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate("/home");
        }, 2000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="loading-screen">
            <div className="loading-screen__background" />

            <div className="loading-screen__content">
                <img className="loading-screen__logo" src={logo} alt="CozyLoop" />

                <p className="loading-screen__subtitle">{subtitle}</p>
            </div>
        </div>
    );
}
