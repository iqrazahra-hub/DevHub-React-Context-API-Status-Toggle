import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

import {
    FaMoon,
    FaSun,
    FaCircle
} from "react-icons/fa";

function Navbar() {

    const {
        theme,
        toggleTheme,
        online,
        toggleOnline
    } = useContext(ThemeContext);

    return (

        <nav className="navbar">

            <div className="logo">

                DevHub

            </div>

            <ul>

                <li><a href="#home">Home</a></li>
<li><a href="#frontend">Frontend</a></li>
<li><a href="#technologies">Backend</a></li>
<li><a href="#Developer Tools">devOps</a></li>
<li><a href="#community">Community</a></li>
<li><a href="#footer">footer</a></li>
            </ul>

            <div className="rightSide">

                <button
                    className={online ? "onlineBtn" : "offlineBtn"}
                    onClick={toggleOnline}
                >

                    <FaCircle />

                    {online ? " Online" : " Offline"}

                </button>

                <button
                    className="themeBtn"
                    onClick={toggleTheme}
                >

                    {theme === "light"
                        ? <FaMoon />
                        : <FaSun />}

                </button>

            </div>

        </nav>

    );

}

export default Navbar;