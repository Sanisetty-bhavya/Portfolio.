# Bhavyasri Sanisetty – Machine Learning Systems Portfolio

Machine Learning Engineer focused on building production-ready AI systems that bridge research and real-world applications. This portfolio showcases expertise in model benchmarking, GenAI/RAG pipelines, and scalable ML inference backends.

The site is built as a true full-stack application demonstrating a system-first approach:
- **Backend:** Python, FastAPI, PyTorch, FAISS (Vector DB), SQLite
- **Frontend:** React, Vite, Tailwind CSS
- **Architecture:** Decoupled React frontend consuming standardized JSON APIs from the FastAPI backend.

---

## 🚀 Key Projects

### 1. Hybrid Transformer Forecasting System (Nature Publication)
- **Problem:** Noisy multivariate time-series forecasting with long-range dependencies.
- **Solution:** Hybrid ANN + Transformer architecture with fuzzy preprocessing.
- **Impact:** 15–20% reduction in MAE/RMSE. Published in *Scientific Reports (Nature Portfolio)*, 2025.

### 2. Smart Agriculture ML Platform
- **Problem:** Need for reliable, secure, and scalable crop recommendations.
- **Solution:** Voting Classifier ensemble evaluated against 20+ models, served via a JWT-secured FastAPI backend.
- **Deployment:** Production-ready on Railway with role-based access control.

### 3. Financial Document Intelligence Assistant (RAG)
- **Problem:** LLM hallucination in specialized financial domains.
- **Solution:** RAG pipeline using semantic chunking, transformer embeddings, and FAISS vector indexing for citation-backed responses.

---

## 📁 Folder Structure

- `backend/` – FastAPI app, PyTorch models, RAG/Inference logic, and database models.
- `frontend/` – React SPA with a developer-focused, ML-first UI.
- `requirements.txt` – Python dependencies (PyTorch, FastAPI, Scikit-learn, etc.).

---

## 🛠️ Technical Stack

- **Machine Learning:** PyTorch, Scikit-learn, Time-Series Modeling, Transformers, Ensemble Learning.
- **GenAI & NLP:** RAG, Embeddings, FAISS, Semantic Search, Prompt Engineering.
- **Backend & APIs:** FastAPI, REST APIs, JWT Authentication, Request Validation (Pydantic).
- **Databases:** MongoDB, SQLite, FAISS (Vector DB).
- **Tools:** Git, Linux, Railway, Postman.

---

## ⚙️ Setup & Installation

### Backend – FastAPI
1. **Virtual Environment:**
   ```powershell
   python -m venv .venv
   .venv\Scripts\activate
   ```
2. **Dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```
3. **Run Server:**
   ```powershell
   python -m uvicorn backend.app.main:app --reload --port 8000
   ```
   *Docs available at: http://localhost:8000/docs*

### Frontend – React + Vite
1. **Dependencies:**
   ```powershell
   cd frontend
   npm install
   ```
2. **Run Dev Server:**
   ```powershell
   npm run dev
   ```
   *Typically available at: http://localhost:5173*

---

## 📊 API Design

All portfolio data is served via real-time JSON endpoints:
- `GET /api/about` – ML identity summary and core strengths.
- `GET /api/skills` – Reordered skill groups prioritizing AI/ML.
- `GET /api/projects` – Comprehensive project list with engineering depth.
- `POST /api/smart-farming/predict` – Real-time ML inference endpoint.

---

## 🤝 Contact & Hiring

- **Target Roles:** Machine Learning Engineer, GenAI Systems Engineer, AI Backend Developer.
- **Email:** bhavyasrisanisetty@gmail.com
- **LinkedIn:** [bhavyasri-sanisetty-31948424b](https://www.linkedin.com/in/bhavyasri-sanisetty-31948424b)
- **GitHub:** [Sanisetty-bhavya](https://github.com/Sanisetty-bhavya)

---

## 🧠 What This Portfolio Demonstrates

For engineering recruiters and technical interviewers:
- **ML Research & Implementation:** Ability to translate academic research into functional PyTorch architectures.
- **System Engineering:** Designing secure, scalable, and modular ML inference services.
- **GenAI Proficiency:** Building production-grade RAG systems with vector indexing and grounded retrieval.
- **Full-Stack Competency:** End-to-end development from data pipelines to responsive, data-driven UIs.
