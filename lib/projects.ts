export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  category: "AI / RAG" | "ML & Streaming" | "Data Engineering" | "Statistics & Forecasting";
  status: "Complete" | "Incomplete";
  repo: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "earnings-intelligence",
    title: "Earnings Intelligence Platform",
    tagline: "Hybrid RAG assistant for SEC filings",
    description:
      "A hybrid retrieval-augmented assistant that answers plain-English questions about SEC 10-K/10-Q filings and earnings call transcripts, grounding every answer in the source text instead of a keyword search.",
    highlights: [
      "Hybrid lexical + semantic retrieval (pgvector) fused with Reciprocal Rank Fusion, then LLM re-ranked",
      "Prefect-orchestrated ingestion pipeline over 1,842 chunks from AAPL, MSFT, NVDA, GOOGL, META filings (2019–2023)",
      "Retrieval evaluated on 261 ground-truth Q&A pairs; LLM answers scored for relevance & faithfulness",
      "FastAPI + Streamlit interface, full monitoring stack with Grafana dashboards, containerized with Docker Compose",
    ],
    tech: ["Python", "FastAPI", "Streamlit", "pgvector", "Prefect", "Docker", "Grafana", "Claude"],
    category: "AI / RAG",
    status: "Complete",
    repo: "https://github.com/arnenyeck06/earnings-intelligence",
    featured: true,
  },
  {
    slug: "f1-win-probability",
    title: "F1 Real-Time Win Probability Pipeline",
    tagline: "Live win-probability inference during race weekends",
    description:
      "A production-style streaming pipeline that ingests live Formula 1 telemetry, computes per-driver feature vectors on every lap, and serves win-probability predictions to a live React dashboard in real time.",
    highlights: [
      "OpenF1 API → Kafka → stream processor → Redis feature store → LightGBM → FastAPI WebSocket → React dashboard",
      "LightGBM model trained on 68 races (2022–2024), 0.975 test AUC vs. 0.965 logistic-regression baseline",
      "9 engineered features per driver: position, tire age, momentum, pit stops, race completion",
      "Animated probability gauges, sparklines and live driver cards; deployable locally or to AWS",
    ],
    tech: ["Python", "Kafka", "Redis", "LightGBM", "FastAPI", "React", "Docker"],
    category: "ML & Streaming",
    status: "Complete",
    repo: "https://github.com/arnenyeck06/F1-Real-Time-Win-Probability-Pipeline",
    featured: true,
  },
  {
    slug: "churn-guard",
    title: "ChurnGuard — Customer Churn Platform",
    tagline: "End-to-end MLOps pipeline for telecom churn",
    description:
      "A production-shaped machine learning platform that predicts telecom customer churn from behavioral, account and usage data — from EDA and feature engineering through Spark processing, model training and a real-time Kafka scoring pipeline.",
    highlights: [
      "Ingests into PostgreSQL and Cassandra; processes at scale with Apache Spark and Hadoop (HDFS)",
      "XGBoost and scikit-learn models for churn probability, served behind a REST API",
      "Real-time prediction streaming via Kafka into an interactive Streamlit dashboard with recommendations",
      "Fully containerized with Docker; documented business requirements and architecture design",
    ],
    tech: ["Apache Spark", "XGBoost", "Kafka", "Cassandra", "PostgreSQL", "Streamlit", "Docker"],
    category: "ML & Streaming",
    status: "Complete",
    repo: "https://github.com/arnenyeck06/CLV-Data-Platform_keystone_data",
    featured: true,
  },
  {
    slug: "bike-lakehouse",
    title: "Bike Lakehouse",
    tagline: "Medallion-architecture pipeline on Databricks",
    description:
      "An end-to-end Databricks lakehouse pipeline that transforms raw ERP/CRM bike sales data into analytics-ready Gold layer tables using Delta Lake and a bronze → silver → gold medallion design.",
    highlights: [
      "Bronze ingestion from ERP and CRM sources; Silver layer standardizes customers, products and sales details",
      "Gold layer builds a dimensional model — dim_customers, dim_products, fact_sales — for downstream analytics",
      "Built on Delta Lake with Unity Catalog governance and serverless compute",
    ],
    tech: ["Databricks", "PySpark", "SQL", "Delta Lake", "Unity Catalog"],
    category: "Data Engineering",
    status: "Complete",
    repo: "https://github.com/arnenyeck06/Databrickrepo",
  },
  {
    slug: "data-warehouse-project",
    title: "SQL Data Warehouse",
    tagline: "Bronze/silver/gold analytics warehouse from scratch",
    description:
      "A portfolio data-warehousing project demonstrating industry-standard ETL practice — raw ERP/CRM datasets modeled through a medallion architecture into a star schema ready for analytics.",
    highlights: [
      "Bronze/silver/gold SQL ETL scripts with documented naming conventions and a data catalog",
      "Star-schema data models and full data-flow / architecture diagrams",
      "Includes test scripts for data quality validation",
    ],
    tech: ["SQL", "ETL", "Data Modeling", "Star Schema"],
    category: "Data Engineering",
    status: "Complete",
    repo: "https://github.com/arnenyeck06/Datawarehouse_project",
  },
  {
    slug: "covid-arima",
    title: "COVID-19 Herd Immunity Forecast",
    tagline: "Continent-level ARIMA time-series forecasting",
    description:
      "A time-series analysis using Our World in Data's COVID-19 dataset to forecast whether continents were on track to reach herd immunity within a 60-day horizon, using ARIMA models fit per continent.",
    highlights: [
      "Continent-specific ARIMA models built on real epidemiological time series",
      "60-day forecast horizon evaluated against observed vaccination/immunity trends",
    ],
    tech: ["Python", "ARIMA", "Time Series", "pandas"],
    category: "Statistics & Forecasting",
    status: "Complete",
    repo: "https://github.com/arnenyeck06/COVID-ARIMA-model",
  },
  {
    slug: "statistical-inference-package",
    title: "Statistical Inference Package",
    tagline: "Gestational diabetes risk classification",
    description:
      "A binary classification study to identify pregnant patients at elevated risk of gestational diabetes from clinical and demographic variables, built to support earlier clinical intervention.",
    highlights: [
      "Full statistical workflow: literature review, EDA, feature selection, model validation and reporting",
      "Binary classification over clinical variables — glucose, blood pressure, BMI, pedigree, age",
    ],
    tech: ["R", "Statistical Inference", "Classification", "Healthcare Analytics"],
    category: "Statistics & Forecasting",
    status: "Complete",
    repo: "https://github.com/arnenyeck06/Statistical-Inference-Package",
  },
  {
    slug: "nba-intelligence-platform",
    title: "NBA Intelligence Platform",
    tagline: "Exploratory analytics on NBA player & game data",
    description:
      "An in-progress sports analytics platform — currently a data acquisition pipeline and exploratory data analysis over NBA player and game data, laying the groundwork for predictive modeling.",
    highlights: [
      "Automated data download pipeline for raw NBA datasets",
      "Exploratory data analysis notebook profiling player and game-level trends",
    ],
    tech: ["Python", "pandas", "Jupyter"],
    category: "Statistics & Forecasting",
    status: "Incomplete",
    repo: "https://github.com/arnenyeck06/NBA-Intelligence-Platform",
  },
];
