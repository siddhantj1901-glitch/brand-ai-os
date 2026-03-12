import time
from utils.logger import get_logger
from utils.helpers import timestamp
from database.db import insert_row

logger = get_logger("orchestrator")

AGENT_REGISTRY = {
    "product_research": "agents.product_research_agent",
    "supplier_sourcing": "agents.supplier_sourcing_agent",
    "costing": "agents.costing_agent",
    "branding": "agents.branding_agent",
    "marketing": "agents.marketing_agent",
    "analytics": "agents.analytics_agent",
}

def run_agent(agent_key: str) -> dict:
    import importlib
    if agent_key not in AGENT_REGISTRY:
        return {"error": f"Unknown agent: {agent_key}"}
    module_path = AGENT_REGISTRY[agent_key]
    logger.info(f"Starting agent: {agent_key}")
    start = time.time()
    try:
        module = importlib.import_module(module_path)
        result = module.run()
        duration = round(time.time() - start, 2)
        insert_row("agent_runs", {
            "agent_name": agent_key,
            "status": "success",
            "output_summary": str(result.get("data", {}))[:500],
            "run_duration_seconds": duration
        })
        logger.info(f"Agent {agent_key} completed in {duration}s")
        return result
    except Exception as e:
        duration = round(time.time() - start, 2)
        insert_row("agent_runs", {
            "agent_name": agent_key,
            "status": "error",
            "output_summary": str(e)[:500],
            "run_duration_seconds": duration
        })
        logger.error(f"Agent {agent_key} failed: {e}")
        return {"agent": agent_key, "status": "error", "error": str(e)}


def run_all() -> dict:
    logger.info("=== Running Full Brand OS Orchestration ===")
    results = {}
    for key in AGENT_REGISTRY:
        results[key] = run_agent(key)
    logger.info("=== All agents completed ===")
    return results
