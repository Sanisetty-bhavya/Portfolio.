function ResearchPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <div>
          <h1 className="section-title text-2xl">Research</h1>
          <p className="section-subtitle">
            Verified, indexed research work in modern energy load forecasting.
          </p>
        </div>
        <div className="card p-6 space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Featured Publication
              </p>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                Hybrid Transformer–ANN–Fuzzy Logic Model for Energy Load Forecasting
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Published in Scientific Reports (Nature Portfolio), 2025
              </p>
            </div>
            <span className="w-fit shrink-0 inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-400">
              Verified Indexed Publication
            </span>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-xs">Overview</h3>
              <p>
                Designed and implemented a hybrid deep-learning architecture combining fuzzy preprocessing, artificial
                neural networks, and transformer attention mechanisms to improve short-term multivariate energy load
                forecasting. The framework was evaluated on real-world hourly consumption data and benchmarked against
                classical machine learning baselines.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-xs">My Contributions</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Designed hybrid ANN + Transformer architecture for nonlinear feature extraction</li>
                  <li>Engineered preprocessing pipelines for noisy multivariate time-series signals</li>
                  <li>Structured cross-validation experiments for reproducible benchmarking</li>
                  <li>Compared against Random Forest, Decision Tree, and Linear Regression baselines</li>
                  <li>Built modular PyTorch training workflows for scalable experimentation</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-xs">Measurable Results</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>15–20% reduction in MAE and RMSE</li>
                  <li>Improved peak-load prediction stability</li>
                  <li>Strong generalization under noisy real-world conditions</li>
                </ul>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-xs">System Design Highlights</h3>
              <div className="rounded-lg bg-slate-100 p-4 font-mono text-xs dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
                <p className="text-accent mb-1">// Architecture Flow</p>
                <p>Data Ingestion → Feature Engineering → Fuzzy Preprocessing → ANN Feature Extraction → Transformer Attention Layer → Prediction Head → Evaluation Metrics</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-xs">Technologies</h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {["Python", "PyTorch", "Transformers", "Time-Series Modeling", "Deep Learning", "Fuzzy Logic", "ANN"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-300 px-3 py-1 text-slate-800 dark:border-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800/50"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <a
              href="https://www.nature.com/articles/s41598-025-04210-1"
              target="_blank"
              rel="noreferrer"
              className="btn-primary px-6"
            >
              View on Nature
            </a>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12137886/"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              View on PMC
            </a>
            <a
              href="https://pubmed.ncbi.nlm.nih.gov/40467760/"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              View on PubMed
            </a>
          </div>

          <p className="pt-2 text-xs italic text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
            This research demonstrates transferable expertise in time-series modeling, model benchmarking, and hybrid deep-learning system design applicable to forecasting, risk modeling, and predictive analytics.
          </p>
        </div>
      </section>
    </div>
  );
}

export default ResearchPage;

