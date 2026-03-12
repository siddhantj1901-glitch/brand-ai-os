from database.db import insert_row
from utils.logger import get_logger
from utils.helpers import build_agent_response, format_inr

logger = get_logger("analytics_agent")

def run() -> dict:
    logger.info("Running Analytics Agent...")

    metrics = [
        {"metric_name": "Gross Margin", "metric_value": 42.3, "metric_unit": "%", "category": "profitability", "period": "projected", "notes": "Based on mid-SKU at ₹1499"},
        {"metric_name": "Customer Acquisition Cost", "metric_value": 180, "metric_unit": "INR", "category": "marketing", "period": "projected", "notes": "D2C industry average for India"},
        {"metric_name": "Average Order Value", "metric_value": 1349, "metric_unit": "INR", "category": "revenue", "period": "projected", "notes": "Blended across 3 SKUs"},
        {"metric_name": "Month 1 Revenue Target", "metric_value": 300000, "metric_unit": "INR", "category": "revenue", "period": "month_1", "notes": "~200 orders"},
        {"metric_name": "Month 3 Revenue Target", "metric_value": 1200000, "metric_unit": "INR", "category": "revenue", "period": "month_3", "notes": "~800 orders"},
        {"metric_name": "Break Even Units (Mid SKU)", "metric_value": 268, "metric_unit": "units", "category": "profitability", "period": "one_time", "notes": "Fixed cost ₹1.5L basis"},
        {"metric_name": "Return Rate Assumption", "metric_value": 3, "metric_unit": "%", "category": "operations", "period": "projected", "notes": "Conservative estimate"},
        {"metric_name": "Repeat Purchase Rate Target", "metric_value": 25, "metric_unit": "%", "category": "retention", "period": "month_6", "notes": "D2C footwear benchmark"},
        {"metric_name": "LTV:CAC Target Ratio", "metric_value": 3.0, "metric_unit": "ratio", "category": "unit_economics", "period": "year_1", "notes": "Minimum healthy ratio"},
        {"metric_name": "Month 6 GMV Target", "metric_value": 5000000, "metric_unit": "INR", "category": "revenue", "period": "month_6", "notes": "5 lakh GMV milestone"},
    ]

    for metric in metrics:
        insert_row("analytics_metrics", metric)

    revenue_projections = [
        {"month": "Month 1", "orders": 200, "gmv": 269800, "gross_profit": 114107},
        {"month": "Month 2", "orders": 350, "gmv": 472150, "gross_profit": 199679},
        {"month": "Month 3", "orders": 550, "gmv": 741950, "gross_profit": 313845},
        {"month": "Month 4", "orders": 800, "gmv": 1079200, "gross_profit": 456482},
        {"month": "Month 5", "orders": 1100, "gmv": 1483900, "gross_profit": 627490},
        {"month": "Month 6", "orders": 1500, "gmv": 2025000, "gross_profit": 856575},
    ]

    cost_breakdown = [
        {"component": "Manufacturing", "amount": 320, "percent": 37.6},
        {"component": "Packaging", "amount": 45, "percent": 5.3},
        {"component": "Shipping", "amount": 65, "percent": 7.6},
        {"component": "Platform Fee", "amount": 30, "percent": 3.5},
        {"component": "Payment Processing", "amount": 30, "percent": 3.5},
        {"component": "Returns Provision", "amount": 45, "percent": 5.3},
        {"component": "Marketing CAC", "amount": 180, "percent": 21.2},
        {"component": "Gross Profit", "amount": 784, "percent": 16.0},
    ]

    output = {
        "key_metrics": metrics,
        "revenue_projections": revenue_projections,
        "cost_breakdown": cost_breakdown,
        "health_indicators": {
            "unit_economics": "Healthy — mid-SKU contributes ₹634 gross profit per unit pre-CAC",
            "cac_payback": "1.2 orders to recover CAC — efficient for D2C",
            "margin_sustainability": "42%+ gross margin supports growth marketing spend",
            "6_month_milestone": "₹50L GMV target achievable with consistent growth"
        }
    }

    logger.info("Analytics Agent completed.")
    return build_agent_response("analytics", "success", output)
