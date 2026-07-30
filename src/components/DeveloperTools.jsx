function DeveloperTools() {

  const tools = [
    {
      name: "VS Code",
      description: "Powerful code editor for developers."
    },
    {
      name: "GitHub",
      description: "Host and manage your source code."
    },
    {
      name: "Docker",
      description: "Containerize and deploy applications."
    },
    {
      name: "Postman",
      description: "Test and manage REST APIs."
    },
    {
      name: "Firebase",
      description: "Backend services for modern apps."
    },
    {
      name: "Figma",
      description: "Design beautiful user interfaces."
    }
  ];

  return (
   <section className="developer-tools" id="devops">

      <h2>Developer Tools</h2>

      <div className="tool-grid">

        {tools.map((tool, index) => (

          <div className="tool-card" key={index}>

            <h3>{tool.name}</h3>

            <p>{tool.description}</p>

          </div>

        ))}

      </div>

    </section>
  );

}

export default DeveloperTools;