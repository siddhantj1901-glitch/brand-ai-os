import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.db import init_db
from services.orchestrator_service import run_agent, run_all, AGENT_REGISTRY
from services.reporting_service import get_dashboard_summary
from database.db import fetch_all
from config import APP_HOST, APP_PORT

app = FastAPI(title="Brand AI OS", description="AI-Driven Brand Operating System for Sandal Brand", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    init_db()


@app.get("/")
def root():
    return {"message": "Brand AI OS is running", "agents": list(AGENT_REGISTRY.keys())}


@app.post("/agents/run-all")
def api_run_all():
    return run_all()


@app.post("/agents/{agent_name}/run")
def api_run_agent(agent_name: str):
    return run_agent(agent_name)


@app.get("/dashboard")
def api_dashboard():
    return get_dashboard_summary()


@app.get("/data/{table_name}")
def api_get_table(table_name: str):
    allowed = ["products", "suppliers", "cost_models", "brand_concepts", "marketing_strategies", "analytics_metrics", "agent_runs"]
    if table_name not in allowed:
        return {"error": "Table not found"}
    return fetch_all(table_name)


if __name__ == "__main__":
    uvicorn.run("main:app", host=APP_HOST, port=APP_PORT, reload=True)
