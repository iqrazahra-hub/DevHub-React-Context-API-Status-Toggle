import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LearningPaths from "./components/LearningPaths";
import Technologies from "./components/Technologies";
import DeveloperTools from "./components/DeveloperTools";
import Community from "./components/Community";
import Footer from "./components/Footer";
import "./App.css";

function App() {

    const { theme } = useContext(ThemeContext);

    return (

        <div className={`app ${theme}`}>

    <Navbar />

    <Hero />

    <LearningPaths />

    <Technologies />

    <DeveloperTools />
    <Community />
    <Footer />

</div>

    );

}

export default App;