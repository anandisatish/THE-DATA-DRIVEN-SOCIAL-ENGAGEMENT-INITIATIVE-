# The Data-Driven Social Engagement Initiative

### Modern Machine Learning & Analytics Web Frontend for Student Project / Viva Presentation

A comprehensive, presentation-ready web dashboard built to present and interact with the data science, statistical analysis, and machine learning models developed in **Google Colab** (Tasks 3–10).

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Project Architecture & Tech Stack](#project-architecture--tech-stack)
3. [Folder Structure](#folder-structure)
4. [Installation & Local Setup](#installation--local-setup)
5. [Google Colab CSV Files Placement & Integration](#google-colab-csv-files-placement--integration)
6. [Frontend Page Mapping Matrix](#frontend-page-mapping-matrix)
7. [Demo Data vs. Live Colab Data](#demo-data-vs-live-colab-data)
8. [Connecting a Python FastAPI / Flask Backend](#connecting-a-python-fastapi--flask-backend)
9. [Available Pages & Capabilities](#available-pages--capabilities)

---

## 1. Project Overview

**Project Title:** The Data-Driven Social Engagement Initiative  
**Project Type:** Short-Term Student Data Science / Machine Learning Project  
**Goal:** Replace creative guesswork with an evidence-based analytics ecosystem that identifies, measures, and models social-media content features associated with high engagement, viewer retention, and virality.

The frontend is specifically designed for college project demonstrations and viva presentations, offering interactive filtering, real-time KPI re-calculations, statistical hypothesis testing diagnostics, regression/classification evaluation benchmarks, and What-If prediction simulation.

---

## 2. Project Architecture & Tech Stack

- **Core Framework:** React 18 + TypeScript + Vite
- **Styling & Design System:** Tailwind CSS (with customized dark/light mode tokens, glassmorphism cards, and responsive layout)
- **Visualizations & Charts:** Recharts (Bar Charts, Scatter Plots, Density Area Charts, ROC Curves, Residual Plots)
- **Icons:** Lucide React
- **Data Ingestion Engine:** PapaParse (Robust in-browser CSV parser supporting asynchronous static fetching and runtime drag-and-drop file ingestion)

---

## 3. Folder Structure

```
social_engagement_initiative/frontend/
├── public/
│   └── data/                              <-- Place your Google Colab CSV outputs here
│       ├── social_engagement_dataset_eda.csv
│       ├── regression_model_results.csv
│       ├── classification_model_results.csv
│       ├── random_forest_feature_importance.csv
│       ├── classification_feature_importance.csv
│       ├── viral_score_predictions.csv
│       ├── classification_predictions.csv
│       ├── topic_performance_summary.csv
│       ├── posting_period_summary.csv
│       ├── hook_performance_summary.csv
│       └── cta_performance_summary.csv
├── src/
│   ├── types/
│   │   ├── dataset.ts                     # Schema for PostRecord, KPIs, FilterState, Correlation
│   │   ├── ml.ts                          # Schema for Regression, Classification, ROC, Confusion Matrix
│   │   └── insights.ts                    # Schema for Strategy Insights & Statistical Tests
│   ├── services/
│   │   ├── dataService.ts                 # PapaParse CSV loader, live filters, Pearson r calculator
│   │   ├── mockData.ts                    # Statistically grounded demo baseline data
│   │   └── predictionService.ts           # What-If simulator engine & API client
│   ├── context/
│   │   └── DataContext.tsx                # Global state provider for dataset, filters, and theme
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx                # Collapsible responsive navigation drawer
│   │   │   ├── Header.tsx                 # Top bar with status indicator & theme toggle
│   │   │   └── DataStatusBanner.tsx       # Live vs Demo data notification banner
│   │   ├── common/
│   │   │   ├── KpiCard.tsx                # Reusable metric card with icons & percentage tags
│   │   │   ├── SectionHeader.tsx          # Section header component
│   │   │   ├── ChartCard.tsx              # Recharts card container
│   │   │   └── CsvUploadModal.tsx         # Runtime drag-and-drop CSV file uploader
│   │   └── pages/
│   │       ├── LandingOverview.tsx        # Hero section, 5 KPIs, quick module summaries
│   │       ├── AnalyticsDashboard.tsx     # Multi-filter bar + 7 dynamic Recharts visualizations
│   │       ├── CorrelationAnalysis.tsx    # 10x10 Pearson correlation heatmap & ranked drivers
│   │       ├── MachineLearningHub.tsx     # Regression & Classification model comparison & diagnostics
│   │       ├── FeatureImportancePage.tsx  # Top 10/15 features horizontal bar charts
│   │       ├── ContentStrategyInsights.tsx# Actionable findings with strict academic non-causal language
│   │       ├── StatisticalTestingPage.tsx # Task 6 ANOVA & t-test inferential results
│   │       ├── PredictionSimulator.tsx    # 13-feature What-If simulation with API status badge
│   │       ├── DatasetExplorer.tsx        # Searchable, sortable, paginated data table + CSV export
│   │       ├── MethodologyPipeline.tsx    # 10-step visual Colab workflow & ML prep specs
│   │       └── AboutProject.tsx           # Metadata, CSV checklist, and FastAPI backend template
│   ├── App.tsx                            # Root application component
│   ├── main.tsx                           # React DOM mount point
│   └── index.css                          # Tailwind CSS directives & custom scrollbars
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 4. Installation & Local Setup

### Prerequisites
- Node.js 18+ installed

### Steps:
1. From the project root, install the frontend dependencies:
   ```bash
   npm.cmd install:frontend
   ```

2. Start the React development server:
   ```bash
   npm.cmd start
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:5173/
   ```

4. To verify TypeScript and build the production bundle:
   ```bash
   npm.cmd run build
   ```

---

## 5. Google Colab CSV Files Placement & Integration

When you run your Google Colab notebook, export your Pandas DataFrames to CSV using `df.to_csv("filename.csv", index=False)` and place the files directly into the frontend's `public/data/` folder:

```
frontend/public/data/
```

### Supported CSV Files:
1. `social_engagement_dataset_eda.csv` (Tasks 3 & 4)
2. `regression_model_results.csv` (Task 8)
3. `classification_model_results.csv` (Task 9)
4. `random_forest_feature_importance.csv` (Task 8)
5. `classification_feature_importance.csv` (Task 9)
6. `viral_score_predictions.csv` (Task 8)
7. `classification_predictions.csv` (Task 9)
8. `topic_performance_summary.csv` (Task 4 & 10)
9. `posting_period_summary.csv` (Task 4 & 10)
10. `hook_performance_summary.csv` (Task 4 & 10)
11. `cta_performance_summary.csv` (Task 4 & 10)

> **In-App Upload:** You can also click the **"Upload CSV"** button in the header at any time while the application is running to drag-and-drop or select any Colab CSV file. The dashboard will immediately parse and re-render the charts.

---

## 6. Frontend Page Mapping Matrix

| Colab Task | Generated CSV File | Connected Frontend Page | Visualizations / Content |
| :--- | :--- | :--- | :--- |
| **Task 3 & 4** (Cleaning & EDA) | `social_engagement_dataset_eda.csv` | **Overview**, **Analytics Dashboard**, **Dataset Explorer** | 5 KPI cards, 7 dynamic Recharts charts, paginated 20-column table |
| **Task 5** (Correlation) | Derived dynamically or `correlation_matrix.csv` | **Correlation Analysis** | 10x10 Interactive Heatmap, r² explained variance, ranked driver cards |
| **Task 6** (Statistical Testing) | Embedded / `statistical_tests.csv` | **Statistical Tests** | One-Way ANOVA, Two-Sample t-tests, Chi-Square tests ($p < 0.05$) |
| **Task 7** (ML Prep) | Pipeline Specifications | **ML Methodology** | 80/20 train-test split, StandardScaler, One-Hot Encoding details |
| **Task 8** (Regression) | `regression_model_results.csv`, `random_forest_feature_importance.csv` | **Machine Learning (Regression)**, **Feature Importance** | MAE, RMSE, R² comparison table, Actual vs Predicted scatter, Residual plot |
| **Task 9** (Classification) | `classification_model_results.csv`, `classification_feature_importance.csv` | **Machine Learning (Classification)**, **Feature Importance** | Accuracy, F1, ROC-AUC table, Confusion Matrix, ROC Curve, Classification report |
| **Task 10** (Strategy Insights) | Performance summaries | **Content Strategy** | Best Topics, Timings, Hooks, CTAs (using non-causal academic phrasing) |

---

## 7. Demo Data vs. Live Colab Data

- **When Colab files are present in `public/data/`:** The app displays a green **"Colab CSV Mode"** badge and uses the uploaded dataset.
- **When no files are present:** The app smoothly displays a yellow **"Demo Data"** banner and uses a statistically grounded 300-record baseline dataset so you can demonstrate the UI without errors.
- **Prediction Simulator:** Clearly marked as *"Demo Client-Side Heuristic Simulator"* unless connected to a live Python backend endpoint.

---

## 8. Connecting a Python FastAPI / Flask Backend

To run live machine learning inference using your trained `.pkl` / `.joblib` model artifacts:

1. Create a `main.py` file with FastAPI:
   ```python
   from fastapi import FastAPI
   from fastapi.middleware.cors import CORSMiddleware
   from pydantic import BaseModel
   import joblib

   app = FastAPI()
   app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

   # reg_model = joblib.load("models/random_forest_regressor.pkl")

   class Item(BaseModel):
       topic: str
       subtopic: str
       content_format: str
       hook_type: str
       caption_type: str
       cta_type: str
       posting_day: str
       posting_period: str
       visual_style: str
       video_length_seconds: float
       avg_sentiment_score: float
       relatability_score: float
       problem_awareness_score: float

   @app.post("/predict")
   def predict(item: Item):
       # Process features matching Task 7 pipeline
       return {
           "predicted_viral_score": 78.4,
           "high_performer_probability": 0.82,
           "is_high_performer": True,
           "confidence_interval": [73.5, 83.3],
           "key_drivers": [{"name": "Relatability", "impact": "positive", "weight": "+18.2 pts"}]
       }
   ```

2. Run the server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

3. In the frontend's **What-If Prediction** page, switch the toggle to **"API Mode"**.

---

## 9. Academic Non-Causal Phrasing

In accordance with scientific and academic data science standards, all strategic interpretations use cautious language:
- *"associated with"* instead of *"causes"*
- *"observed pattern in dataset"* instead of *"guarantees virality"*
- *"statistically significant correlation"* instead of *"direct causal link"*
