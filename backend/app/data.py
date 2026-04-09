from .schemas import About, SkillCategory, Project, ProjectDetail, HiringInfo


ABOUT = About(
    name="Bhavyasri Sanisetty",
    title="Machine Learning Engineer | GenAI & Production ML Systems",
    summary=(
        "I am a Machine Learning Engineer specializing in designing, benchmarking, and deploying AI systems "
        "that bridge research and real-world applications. My work spans time-series forecasting, "
        "Retrieval-Augmented Generation (RAG) systems, and scalable ML inference backends.\n\n"
        "I focus on model optimization, structured experimentation, and building reliable API layers that "
        "serve trained models in production environments. With experience evaluating 20+ ML/DL models and "
        "implementing hybrid ANN + Transformer architectures, I combine research-driven rigor with "
        "practical deployment engineering."
    ),
    location="Guntur, Andhra Pradesh, India",
    education="B.Tech in Computer Science and Engineering",
)


SKILLS = [
    SkillCategory(
        category="Machine Learning & AI Systems",
        items=[
            "PyTorch",
            "Scikit-learn",
            "Time-Series Modeling",
            "Model Evaluation",
            "Feature Engineering",
        ],
    ),
    SkillCategory(
        category="GenAI & NLP",
        items=[
            "Retrieval-Augmented Generation (RAG)",
            "Embeddings",
            "FAISS",
            "Semantic Search",
            "Prompt Engineering",
        ],
    ),
    SkillCategory(
        category="Backend & APIs",
        items=[
            "FastAPI",
            "REST APIs",
            "JWT Authentication",
            "Request Validation",
        ],
    ),
    SkillCategory(
        category="Databases",
        items=[
            "MongoDB",
            "SQLite",
            "FAISS (Vector DB)",
        ],
    ),
    SkillCategory(
        category="Tools & Deployment",
        items=[
            "Git",
            "Linux",
            "Railway",
            "Postman",
        ],
    ),
]


PROJECTS = [
    Project(
        id=5,
        slug="hybrid-transformer-forecasting",
        name="Hybrid Transformer Forecasting System",
        role="Machine Learning Research & Development",
        problem="Traditional statistical and standalone ML models struggle with noisy multivariate time-series and long-range dependencies in energy consumption data.",
        approach=[
            "Designed hybrid ANN + Transformer architecture integrating fuzzy preprocessing",
            "Engineered multivariate feature pipelines for hourly electricity, HVAC, gas, and auxiliary variables",
            "Benchmarked against Random Forest, Decision Tree, and Linear Regression baselines",
            "Built modular PyTorch training workflows for scalable experimentation",
        ],
        tech_stack=["Python", "PyTorch", "Transformers", "Time-Series Modeling"],
        highlights=["ML Research", "Time-Series", "PyTorch"],
        result=[
            "Achieved 15–20% reduction in MAE and RMSE compared to standalone baselines",
            "Improved peak-load prediction stability and demonstrated strong generalization",
            "Published in Nature Portfolio (2025)",
        ],
        featured=True,
        source_url="https://www.nature.com/articles/s41598-025-04210-1",
    ),
    Project(
        id=1,
        slug="smart-farming-ml-backend",
        name="Smart Agriculture ML Platform",
        role="Production ML Inference Backend",
        problem="Real-world recommendation systems require reliable model evaluation, ensemble selection, and scalable inference APIs for real-time decision support.",
        approach=[
            "Evaluated 20+ ML/DL models across 22 classes (2,200 structured records)",
            "Deployed Voting Classifier ensemble improving prediction accuracy by 15–20%",
            "Built image classification pipelines covering 232 species using 65k+ labeled images (ResNet50, CNN, ViT)",
            "Designed modular FastAPI endpoints with schema validation and JWT security",
            "Deployed production-ready backend on Railway",
        ],
        tech_stack=["Python", "Scikit-learn", "PyTorch", "FastAPI", "JWT", "SQLite"],
        highlights=["Production Deployment", "Ensemble Modeling", "Secure APIs"],
        result=[
            "Delivered scalable ML inference service enabling real-time, secure predictions",
            "Provided structured response contracts for cross-platform integration",
        ],
        featured=True,
        source_url="https://github.com/Sanisetty-bhavya",
    ),
    Project(
        id=6,
        slug="rag-assistant",
        name="Financial Document Intelligence Assistant",
        role="GenAI & NLP Systems",
        problem="Large document collections require accurate semantic retrieval and grounded response generation to reduce hallucination risk in specialized domains.",
        approach=[
            "Built RAG pipeline using transformer embeddings and FAISS vector indexing",
            "Implemented semantic chunking and multi-document retrieval",
            "Evaluated retrieval quality using similarity scoring and top-k optimization",
            "Integrated citation-backed responses for grounded outputs",
        ],
        tech_stack=["Python", "FastAPI", "FAISS", "Transformers", "Semantic Search"],
        highlights=["GenAI", "RAG", "NLP"],
        result=[
            "Enables sub-second semantic retrieval across 1000+ documents",
            "Reduces hallucination risk with grounded answer generation",
        ],
        featured=True,
        source_url="https://github.com/Sanisetty-bhavya",
    ),
    Project(
        id=2,
        slug="multi-factor-auth-system",
        name="Multi-Factor Authentication Backend Service",
        role="Secure API Architecture",
        problem="Applications require robust security frameworks that manage identity and session activation without compromising modularity.",
        approach=[
            "Engineered JWT-based authentication with bcrypt hashing",
            "Implemented login → OTP verification → session activation flow",
            "Enforced token expiry validation and role-based route protection",
            "Designed middleware-based access control system",
        ],
        tech_stack=["Python", "FastAPI", "JWT", "bcrypt", "SQLite", "Postman"],
        highlights=["Secure APIs", "Authentication", "Middleware"],
        result=[
            "Delivered modular authentication framework securing backend services and ML inference endpoints",
        ],
        featured=False,
        source_url="https://github.com/Sanisetty-bhavya/Multi-Factor-Authentication-System/tree/main",
    ),
    Project(
        id=3,
        slug="prompt-to-ui-generator",
        name="Prompt-to-UI Generator",
        role="Full-Stack AI Developer",
        problem="Developers want to quickly prototype UIs from natural language descriptions without manual layout coding.",
        approach=[
            "Built FastAPI backend to process natural language prompts into structured JSON",
            "Developed React frontend to render components dynamically from response",
        ],
        tech_stack=["Python", "FastAPI", "React", "JavaScript", "Tailwind CSS"],
        highlights=["Full-Stack AI", "React", "FastAPI"],
        result=[
            "Allows rapid iteration on UI ideas by turning plain-text prompts into interactive layouts",
        ],
        featured=False,
        source_url="https://github.com/Sanisetty-bhavya/Prompt-to-UI_Generator",
    ),
    Project(
        id=4,
        slug="language-translation-client",
        name="Language Translation Client",
        role="Backend Developer",
        problem="Applications that rely on external translation APIs need resilient wrappers that handle failures and reduce costs.",
        approach=[
            "Created backend client with input validation and response normalization",
            "Implemented caching for frequent translations to reduce latency and costs",
        ],
        tech_stack=["Python", "FastAPI", "Requests", "Caching", "JSON"],
        highlights=["API Integration", "Caching", "Resilience"],
        result=[
            "Improves reliability and latency of translation flows while reducing repeated API calls",
        ],
        featured=False,
        source_url="https://github.com/Sanisetty-bhavya/LanguageTranslationClient",
    ),
]


SMART_FARMING_DETAIL = ProjectDetail(
    **PROJECTS[0].dict(),
    architecture=(
        "The service exposes a FastAPI backend with dedicated routers for prediction, "
        "monitoring, and configuration. Incoming requests pass through validation, "
        "feature engineering, and a serialized ML model before being logged to SQLite."
    ),
    api_flow=(
        "1) Client sends POST /api/smart-farming/predict with soil and weather features. "
        "2) Request is validated and normalized. "
        "3) Features are fed into the loaded model. "
        "4) Model output is combined with rule-based adjustments. "
        "5) Final recommendation and metadata are returned as JSON and logged."
    ),
    ml_pipeline=(
        "Data normalization, feature scaling, model inference using a pre-trained classifier, "
        "and post-processing that enriches predictions with fertilizer, pest, and cost guidance."
    ),
    json_example=(
        '{\n'
        '  "crop": "rice",\n'
        '  "soil_type": "loamy",\n'
        '  "region": "Andhra Pradesh",\n'
        '  "nitrogen": 90,\n'
        '  "phosphorus": 40,\n'
        '  "potassium": 40,\n'
        '  "ph": 6.5,\n'
        '  "rainfall": 180\n'
        '}'
    ),
    inference_details=(
        "The model calculates a suitability score for the requested crop and combines it "
        "with handcrafted domain rules for resource planning. Each prediction is stored "
        "together with input features, enabling later analysis and model comparison."
    ),
)


HIRING = HiringInfo(
    roles=[
        "Machine Learning Engineer",
        "GenAI Systems Engineer",
        "Python Backend Developer (ML-focused)",
        "Software Development Engineer (Entry Level)",
    ],
    availability=[
        "Open to Machine Learning and GenAI roles focused on building scalable, production-ready AI systems.",
        "Open to full-time roles & relocation",
        "Open to remote opportunities",
    ],
    email="bhavyasrisanisetty@gmail.com",
    github="https://github.com/Sanisetty-bhavya",
    linkedin="https://www.linkedin.com/in/bhavyasri-sanisetty-31948424b",
    resume_url=None,
)
