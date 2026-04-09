import Hero from "../components/Hero.jsx";
import ProductionHighlights from "../components/ProductionHighlights.jsx";
import TechStack from "../components/TechStack.jsx";
import Projects from "../components/Projects.jsx";
import Hiring from "../components/Hiring.jsx";

function HomePage({ about, skills, projects, hiring, apiBaseUrl }) {
  // Sort projects: Featured first, then by the specific requested order
  const featuredOrder = [
    "hybrid-transformer-forecasting",
    "smart-farming-ml-backend",
    "rag-assistant"
  ];

  const sortedProjects = [...projects].sort((a, b) => {
    const aIndex = featuredOrder.indexOf(a.slug);
    const bIndex = featuredOrder.indexOf(b.slug);
    
    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
    if (aIndex !== -1) return -1;
    if (bIndex !== -1) return 1;
    return 0;
  });

  const featuredProjects = sortedProjects.filter(p => p.featured);

  return (
    <div className="space-y-16">
      <Hero about={about} apiBaseUrl={apiBaseUrl} />
      <ProductionHighlights />
      <Projects projects={featuredProjects} />
      <TechStack skills={skills} />
      {hiring && <Hiring hiring={hiring} />}
    </div>
  );
}

export default HomePage;

