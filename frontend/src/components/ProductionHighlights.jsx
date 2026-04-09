function ProductionHighlights() {
  const highlights = [
    {
      title: "Hybrid Forecasting System",
      description: "Reduced MAE/RMSE by 15–20% using ANN + Transformer hybrid architecture.",
      icon: "📈",
    },
    {
      title: "ML Inference Backend",
      description: "Deployed FastAPI-based ML service with structured JSON APIs and JWT security.",
      icon: "🚀",
    },
    {
      title: "RAG Document Intelligence",
      description: "Built FAISS-based semantic retrieval pipeline for grounded LLM responses.",
      icon: "🧠",
    },
    {
      title: "Ensemble Model Benchmarking",
      description: "Compared 20 ML/DL models and deployed Voting Classifier for performance gains.",
      icon: "⚖️",
    },
  ];

  return (
    <section id="production-highlights" className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h2 className="section-title">Production ML Highlights</h2>
          <p className="section-subtitle">Real-world applications of machine learning and AI systems</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.title} className="card p-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">{item.icon}</span>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {item.title}
              </p>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductionHighlights;
