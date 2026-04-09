import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";

function ProjectDetailPage({ projects, apiBaseUrl }) {
  const { id } = useParams();

  const project = projects.find((p) => p.slug === id);

  const content = useMemo(() => {
    if (!project) return null;
    if (project.slug === "hybrid-transformer-forecasting") {
      return {
        title: "Hybrid Transformer Forecasting System",
        badge: "ML Research",
        sections: [
          {
            title: "Problem Statement",
            content: "Short-term energy load forecasting is challenging due to noisy multivariate signals and long-range temporal dependencies. Traditional statistical and standalone ML models struggle to capture nonlinear interactions and long-term trends simultaneously. The objective was to design a hybrid architecture that improves forecasting robustness and reduces prediction error on real-world electricity consumption datasets."
          },
          {
            title: "Data / Inputs",
            list: [
              "Electricity consumption",
              "Gas usage",
              "HVAC load",
              "Auxiliary environmental signals",
              "Dataset characteristics: High temporal dependency, Noisy real-world measurements, Seasonal and peak-load patterns"
            ]
          },
          {
            title: "Data Pipeline",
            list: [
              "Time indexing and temporal feature extraction",
              "Normalization and scaling",
              "Sliding window sequence generation",
              "Fuzzy preprocessing for noise smoothing"
            ]
          },
          {
            title: "Model / Core Logic",
            content: "Hybrid Design: ANN layer for nonlinear feature extraction, Transformer attention mechanism for long-range dependency modeling, and a prediction head for regression output.",
            flow: [
              "Input Time-Series",
              "  ↓",
              "Feature Engineering",
              "  ↓",
              "Fuzzy Preprocessing",
              "  ↓",
              "ANN Representation Layer",
              "  ↓",
              "Transformer Attention Block",
              "  ↓",
              "Regression Output"
            ]
          },
          {
            title: "Evaluation Strategy",
            content: "Benchmarked against Random Forest, Decision Tree, and Linear Regression baselines using MAE and RMSE metrics.",
            list: [
              "15–20% reduction in prediction error",
              "Improved peak-load prediction stability"
            ]
          },
          {
            title: "Engineering Highlights",
            list: [
              "Modular PyTorch training framework",
              "Reproducible experiment tracking",
              "Configurable model variants",
              "Cross-validation for robustness"
            ]
          },
          {
            title: "Future Improvements",
            list: [
              "Multi-horizon forecasting",
              "Probabilistic prediction intervals",
              "Deployment as streaming inference API"
            ]
          }
        ]
      };
    }
    if (project.slug === "smart-farming-ml-backend") {
      return {
        title: "Smart Agriculture ML Platform",
        badge: "Production ML",
        sections: [
          {
            title: "Problem Statement",
            content: "Farmers require reliable crop and pest recommendations based on environmental and soil conditions. Rule-based systems fail to generalize across diverse agricultural contexts. The objective was to build a scalable ML inference backend integrating structured data and image classification models."
          },
          {
            title: "Data / Inputs",
            list: [
              "Structured: Nitrogen (N), Phosphorus (P), Potassium (K), Soil pH, Temperature, Humidity, Rainfall",
              "Image: 65,000+ labeled images covering 232 species classes"
            ]
          },
          {
            title: "Data Pipeline",
            list: [
              "Structured: Missing value handling, Feature scaling, Label encoding",
              "Image: Resizing, Normalization, Augmentation"
            ]
          },
          {
            title: "Model / Core Logic",
            content: "Evaluated 20 ML/DL models including Random Forest, SVM, Neural Networks, ResNet50, and Vision Transformer (ViT). Deployed a Voting Classifier Ensemble for a 15–20% performance gain."
          },
          {
            title: "System Architecture",
            flow: [
              "Client",
              "  ↓",
              "FastAPI Endpoint",
              "  ↓",
              "Input Validation (Pydantic)",
              "  ↓",
              "Ensemble Model Inference",
              "  ↓",
              "Post-Processing Logic",
              "  ↓",
              "SQLite Logging",
              "  ↓",
              "Structured JSON Response"
            ]
          },
          {
            title: "Deployment & Engineering",
            list: [
              "Deployed on Railway",
              "JWT-secured endpoints",
              "Role-based access control",
              "Stateless request-response architecture"
            ]
          },
          {
            title: "API Contract",
            json: {
              request: {
                method: "POST",
                path: "/api/smart-farming/predict",
                body: {
                  nitrogen: 90,
                  phosphorus: 40,
                  potassium: 40,
                  temperature: 28,
                  humidity: 80,
                  ph: 6.5,
                  rainfall: 180
                }
              },
              response: {
                prediction: "Rice",
                confidence: 0.87
              }
            }
          },
          {
            title: "Engineering Decisions",
            list: [
              "Ensemble for improved generalization",
              "FastAPI for async inference",
              "JWT for secure access"
            ]
          }
        ]
      };
    }
    if (project.slug === "rag-assistant") {
      return {
        title: "Financial Document Intelligence Assistant",
        badge: "GenAI / RAG",
        sections: [
          {
            title: "Problem Statement",
            content: "Large Language Models (LLMs) often hallucinate when generating answers without grounded context. Financial document querying requires precise citation-backed responses to ensure accuracy and trust."
          },
          {
            title: "Data / Inputs",
            list: [
              "Multi-document PDF ingestion",
              "Financial reports and balance sheets",
              "Structured text chunks"
            ]
          },
          {
            title: "Data Pipeline",
            list: [
              "Document parsing and text extraction",
              "Semantic chunking for context preservation",
              "Embedding generation via transformer models",
              "Vector indexing using FAISS"
            ]
          },
          {
            title: "Model / Core Logic",
            flow: [
              "User Query",
              "  ↓",
              "Embedding Generation",
              "  ↓",
              "FAISS Similarity Search",
              "  ↓",
              "Top-k Retrieval",
              "  ↓",
              "Context Injection",
              "  ↓",
              "Transformer Generation",
              "  ↓",
              "Citation-backed Response"
            ]
          },
          {
            title: "Evaluation Strategy",
            list: [
              "Similarity scoring for retrieval quality",
              "Top-k retrieval validation",
              "Context relevance and groundedness testing"
            ]
          },
          {
            title: "Deployment & Engineering",
            list: [
              "FastAPI backend for low-latency serving",
              "Document upload and indexing endpoints",
              "Modular retrieval pipeline for scalable document processing"
            ]
          },
          {
            title: "Engineering Decisions",
            list: [
              "FAISS chosen for scalable, efficient vector indexing",
              "Chunk size tuning for retrieval precision",
              "Citation grounding to reduce hallucination risk"
            ]
          }
        ]
      };
    }
    if (project.slug === "multi-factor-auth-system") {
      return {
        title: "Multi-Factor Authentication Backend Service",
        badge: "Security",
        sections: [
          {
            title: "Problem Statement",
            content: "Standard password authentication is insufficient for securing sensitive APIs. A layered authentication mechanism was required to mitigate credential-based attacks."
          },
          {
            title: "System Architecture",
            flow: [
              "Login Request",
              "  ↓",
              "Password Hash Verification (bcrypt)",
              "  ↓",
              "OTP Generation",
              "  ↓",
              "OTP Validation",
              "  ↓",
              "JWT Token Issuance",
              "  ↓",
              "Protected Route Access"
            ]
          },
          {
            title: "Deployment & Engineering",
            list: [
              "Token expiry and rotation enforcement",
              "Middleware-based access control",
              "Role-based route protection",
              "Stateless session validation"
            ]
          },
          {
            title: "Engineering Decisions",
            list: [
              "JWT for scalable stateless authentication",
              "bcrypt for industry-standard secure hashing",
              "Layered verification to mitigate credential abuse"
            ]
          }
        ]
      };
    }
    if (project.slug === "language-translation-client") {
      return {
        title: "Language Translation Client",
        badge: "API Integration",
        sections: [
          {
            title: "Problem Statement",
            content: "External translation APIs can fail or return inconsistent JSON structures. A resilient wrapper system was required to ensure reliability and schema stability."
          },
          {
            title: "System Architecture",
            flow: [
              "Client Request",
              "  ↓",
              "Input Validation",
              "  ↓",
              "External API Call",
              "  ↓",
              "Response Normalization",
              "  ↓",
              "Caching Layer",
              "  ↓",
              "Structured Output"
            ]
          },
          {
            title: "Engineering Highlights",
            list: [
              "Failure-handling and retry mechanisms",
              "JSON normalization into a stable internal schema",
              "Caching to reduce repeated calls and latency",
              "Modular backend client design"
            ]
          }
        ]
      };
    }
    if (project.slug === "prompt-to-ui-generator") {
      return {
        title: "Prompt-to-UI Generator",
        badge: "Full-Stack AI",
        sections: [
          {
            title: "Problem Statement",
            content: "Developers often need rapid UI prototypes from natural language descriptions. This tool automates the mapping of plain-text intents to functional React components."
          },
          {
            title: "System Architecture",
            flow: [
              "User Prompt",
              "  ↓",
              "FastAPI NLP Processor",
              "  ↓",
              "Intent Mapping",
              "  ↓",
              "Structured UI JSON",
              "  ↓",
              "Dynamic React Renderer"
            ]
          },
          {
            title: "Engineering Highlights",
            list: [
              "Modular intent parsing logic",
              "Component-based schema mapping",
              "Dynamic frontend hydration from backend JSON"
            ]
          },
          {
            title: "Future Improvements",
            list: [
              "LLM integration for complex multi-page layouts",
              "Real-time preview and drag-and-drop editing"
            ]
          }
        ]
      };
    }
    return null;
  }, [project]);

  if (!project || !content) {
    return (
      <div className="space-y-4">
        <p className="section-title text-xl">Project not found</p>
        <p className="section-subtitle">
          The requested project does not exist.{" "}
          <Link to="/projects" className="text-accent hover:underline">
            Back to projects
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <header className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold">
                Project Detail
              </span>
              <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent dark:text-accent/90">
                {content.badge}
              </span>
            </div>
            <h1 className="section-title text-3xl font-bold">{content.title}</h1>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={project.source_url || "https://github.com/Sanisetty-bhavya"}
              target="_blank"
              rel="noreferrer"
              className="btn-primary px-5 py-2 text-xs"
            >
              View Source Code
            </a>
            <Link to="/projects" className="btn-outline px-5 py-2 text-xs">
              Back to Projects
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] font-medium text-slate-700 dark:text-slate-300">
          {project.tech_stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-slate-100 border border-slate-200 px-3 py-1 dark:bg-slate-900/50 dark:border-slate-800"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="space-y-8">
          {content.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">
                {section.title}
              </h3>
              {section.content && (
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {section.content}
                </p>
              )}
              {section.list && (
                <ul className="list-disc list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
                  {section.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
              {section.flow && (
                <div className="code-window mt-2">
                  <pre className="whitespace-pre-wrap text-xs text-emerald-400 font-mono">
                    {section.flow.join("\n")}
                  </pre>
                </div>
              )}
              {section.json && (
                <div className="space-y-3 mt-2">
                  <div className="code-window bg-slate-950 p-4 rounded-lg">
                    <p className="text-[10px] uppercase font-bold text-slate-500 mb-2">// Request Example</p>
                    <pre className="text-xs text-blue-400">
                      {JSON.stringify(section.json.request, null, 2)}
                    </pre>
                  </div>
                  <div className="code-window bg-slate-950 p-4 rounded-lg">
                    <p className="text-[10px] uppercase font-bold text-slate-500 mb-2">// Response Example</p>
                    <pre className="text-xs text-emerald-400">
                      {JSON.stringify(section.json.response, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        <aside className="space-y-6">
          <div className="card p-5 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Project Context
            </h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-100">Role</p>
                <p className="text-slate-600 dark:text-slate-400">{project.role}</p>
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-100">Primary Goal</p>
                <p className="text-slate-600 dark:text-slate-400">{project.problem}</p>
              </div>
            </div>
          </div>
          
          <div className="card p-5 bg-accent/5 border-accent/20">
            <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
              Key Engineering Outcome
            </h4>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {project.result[0]}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default ProjectDetailPage;
