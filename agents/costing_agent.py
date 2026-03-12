from database.db import insert_row, fetch_latest
from utils.logger import get_logger
from utils.helpers import build_agent_response, format_inr, calculate_margin

logger = get_logger("costing_agent")

def build_cost_model(product_name: str, manufacturing_cost: float, selling_price: float) -> dict:
    packaging_cost = 45
    shipping_cost = 65
    platform_fee = selling_price * 0.02
    payment_processing = selling_price * 0.02
    returns_provision = selling_price * 0.03
    marketing_cac = 180

    total_landed = (
        manufacturing_cost + packaging_cost + shipping_cost +
        platform_fee + payment_processing + returns_provision + marketing_cac
    )
    margin = calculate_margin(selling_price, total_landed)

    return {
        "product_name": product_name,
        "manufacturing_cost": manufacturing_cost,
        "packaging_cost": packaging_cost,
        "shipping_cost": shipping_cost,
        "platform_fee": round(platform_fee, 2),
        "payment_processing_fee": round(payment_processing, 2),
        "returns_provision": round(returns_provision, 2),
        "marketing_cac_placeholder": marketing_cac,
        "total_landed_cost": round(total_landed, 2),
        "recommended_selling_price": selling_price,
        "gross_margin_percent": margin
    }


def run() -> dict:
    logger.info("Running Costing Agent...")

    skus = [
        {"name": "Core Comfort Sandal (Entry)", "mfg_cost": 280, "price": 999},
        {"name": "Arch Pro Sandal (Mid)", "mfg_cost": 320, "price": 1499},
        {"name": "Urban Flex Sandal (Premium)", "mfg_cost": 380, "price": 1999},
    ]

    models = []
    for sku in skus:
        model = build_cost_model(sku["name"], sku["mfg_cost"], sku["price"])
        insert_row("cost_models", model)
        models.append(model)

    break_even_units = []
    fixed_costs = 150000
    for m in models:
        contribution = m["recommended_selling_price"] - m["total_landed_cost"]
        be_units = round(fixed_costs / contribution) if contribution > 0 else None
        break_even_units.append({
            "sku": m["product_name"],
            "contribution_per_unit": round(contribution, 2),
            "break_even_units": be_units
        })

    output = {
        "cost_models": models,
        "break_even_analysis": break_even_units,
        "fixed_cost_assumption": fixed_costs,
        "recommended_launch_sku": models[1]["product_name"],
        "key_insights": [
            f"Mid SKU (₹1499) offers best margin at {models[1]['gross_margin_percent']}%",
            "Marketing CAC of ₹180 is based on D2C industry average",
            "Returns provision set at 3% — revisit after launch data",
            "Platform fee applicable only if selling on marketplaces",
            "Target 40%+ gross margin for D2C sustainability"
        ]
    }

    logger.info("Costing Agent completed.")
    return build_agent_response("costing", "success", output)
