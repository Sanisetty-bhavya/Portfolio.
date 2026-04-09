import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  const isFeatured = project.featured;
  const sourceUrl = project.source_url || "https://github.com/Sanisetty-bhavya";
  return (
    <article className="card p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {project.role}
          </p>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            {project.name}
          </h3>
          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-2">
              {project.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="rounded-full bg-accent/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-accent dark:text-accent/90"
                >
                  {highlight}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          {isFeatured && (
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
              Featured
            </span>
          )}
        </div>
      </div>
      <div className="text-xs space-y-3 text-slate-700 dark:text-slate-300">
        <div>
          <span className="font-semibold text-slate-900 dark:text-slate-200">
            Problem:
          </span>{" "}
          {project.problem}
        </div>
        <div>
          <span className="font-semibold text-slate-900 dark:text-slate-200">
            Approach:
          </span>
          <ul className="mt-1 list-disc list-inside space-y-0.5">
            {project.approach.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <span className="font-semibold text-slate-900 dark:text-slate-200">
            Result:
          </span>
          <ul className="mt-1 list-disc list-inside space-y-0.5">
            {project.result.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 text-[10px] text-slate-800 dark:text-slate-300">
        {project.tech_stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800/80"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link
          to={`/projects/${project.slug}`}
          className="btn-primary text-xs"
        >
          View Details
        </Link>
        <a
          href={sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-outline text-[11px]"
        >
          View Source Code
        </a>
      </div>
    </article>
  );
}

function Projects({ projects, showHeader = true }) {
  return (
    <section id="projects" className="space-y-4">
      {showHeader && (
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h2 className="section-title">Machine Learning & AI Systems</h2>
            <p className="section-subtitle">
              Research-backed AI systems and deployed ML services spanning forecasting, NLP, and secure inference pipelines.
            </p>
          </div>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
