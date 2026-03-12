# Brand AI OS — Sandal Brand Intelligence Platform

AI-driven Brand Operating System for launching and running a D2C sandal brand in India.

## Architecture

- **Backend**: FastAPI + Python + SQLite
- **Agents**: 6 modular AI agents (product, supplier, costing, branding, marketing, analytics)
- **Frontend**: Next.js 14 + Tailwind CSS + Recharts
- **Database**: SQLite (file-based, zero-config)

## Setup

### Backend

```bash
cd brand_ai_os
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python main.py
```

Backend runs at: http://localhost:8000

### Frontend

```bash
cd brand_ai_os/frontend/dashboard_app
npm install
npm run dev
```

Dashboard runs at: http://localhost:3000

## Usage

### Run all agents via CLI
```bash
python -c "from services.orchestrator_service import run_all; import json; print(json.dumps(run_all(), indent=2))"
```

### Run a single agent
```bash
python -c "from agents.product_research_agent import run; import json; print(json.dumps(run(), indent=2))"
```

### API Endpoints
- `GET /` — Health check
- `POST /agents/run-all` — Run all agents
- `POST /agents/{name}/run` — Run single agent
- `GET /dashboard` — Dashboard summary
- `GET /data/{table}` — Raw table data

## Agents

| Agent | Responsibility |
|---|---|
| product_research | Market analysis, product concept, price bands |
| supplier_sourcing | Manufacturer database, cluster analysis |
| costing | Unit economics, margin, break-even |
| branding | Brand names, taglines, positioning |
| marketing | Campaigns, ad copy, launch plan |
| analytics | Revenue projections, KPIs, charts |
