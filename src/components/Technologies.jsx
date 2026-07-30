function Technologies() {

    const techs = [
        "⚛ React",
        "🟨 JavaScript",
        "🟩 Node.js",
        "🐍 Python",
        "🐳 Docker",
        "☸ Kubernetes",
        "🔥 Firebase",
        "🐙 GitHub"
    ];

    return (

        <section className="technologies" id="technologies">

            <h2>Popular Technologies</h2>

            <div className="tech-grid">

                {techs.map((tech, index) => (

                    <div className="tech-card" key={index}>

                        <h3>{tech}</h3>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Technologies;