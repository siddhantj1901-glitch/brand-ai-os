from database.db import fetch_all, fetch_latest
from utils.logger import get_logger

logger = get_logger("reporting")

def get_dashboard_summary() -> dict:
    products = fetch_latest("products", 1)
    suppliers = fetch_latest("suppliers", 5)
    cost_models = fetch_all("cost_models")
    brand_concepts = fetch_all("brand_concepts")
    metrics = fetch_all("analytics_metrics")
    strategies = fetch_latest("marketing_strategies", 4)
    agent_runs = fetch_latest("agent_runs", 10)

    best_margin_sku = None
    if cost_models:
        best_margin_sku = max(cost_models, key=lambda x: x.get("gross_margin_percent", 0))

    top_brand = None
    if brand_concepts:
        top_brand = max(brand_concepts, key=lambda x: x.get("score", 0))

    best_supplier = None
    if suppliers:
        scored = [s for s in suppliers if s.get("rating") and s.get("estimated_price_per_unit")]
        if scored:
            best_supplier = min(scored, key=lambda x: x["estimated_price_per_unit"] / x["rating"])

    margin_metric = next((m for m in metrics if m["metric_name"] == "Gross Margin"), None)
    cac_metric = next((m for m in metrics if m["metric_name"] == "Customer Acquisition Cost"), None)

    return {
        "overview": {
            "recommended_product": products[0]["name"] if products else "Run agents first",
            "suggested_price": products[0]["recommended_price"] if products else None,
            "estimated_margin": margin_metric["metric_value"] if margin_metric else None,
            "top_supplier": best_supplier["supplier_name"] if best_supplier else None,
            "top_brand_concept": top_brand["brand_name"] if top_brand else None,
            "cac_estimate": cac_metric["metric_value"] if cac_metric else None,
        },
        "products": products,
        "suppliers": suppliers,
        "cost_models": cost_models,
        "brand_concepts": brand_concepts,
        "analytics_metrics": metrics,
        "marketing_strategies": strategies,
        "agent_runs": agent_runs,
    }
