import Projects from "../components/Projects.jsx";

function ProjectsPage({ projects }) {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="section-title text-2xl">Machine Learning, GenAI & Production Systems</h1>
        <p className="section-subtitle">
          Research-backed AI systems and deployed ML services spanning forecasting, NLP, and secure inference pipelines.
        </p>
      </header>
      <Projects projects={projects} showHeader={false} />
    </div>
  );
}

export default ProjectsPage;
