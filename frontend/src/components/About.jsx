function About({ about }) {
  const coreStrengths = [
    "Model benchmarking & performance optimization",
    "Hybrid deep-learning system design (ANN + Transformers)",
    "GenAI pipelines with embeddings and vector search",
    "Secure ML inference APIs with structured schema validation",
  ];

  return (
    <section id="about" className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h2 className="section-title">About</h2>
          <p className="section-subtitle">Machine Learning Engineer focused on building production-ready AI systems.</p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="card p-5 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <p className="whitespace-pre-line">{about.summary}</p>

          <div className="space-y-2 pt-2">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">Core Strengths</h3>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
              {coreStrengths.map((strength) => (
                <li key={strength} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-slate-400 dark:bg-slate-600" />
                  {strength}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <div className="card p-4 space-y-1">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Education</p>
            <p className="font-medium text-slate-900 dark:text-slate-100">{about.education}</p>
          </div>
          <div className="card p-4 space-y-1">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Location</p>
            <p className="font-medium text-slate-900 dark:text-slate-100">{about.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
