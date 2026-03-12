import json
from datetime import datetime
from typing import Any


def to_json(data: Any) -> str:
    return json.dumps(data, indent=2, default=str)


def timestamp() -> str:
    return datetime.now().isoformat()


def format_inr(amount: float) -> str:
    return f"₹{amount:,.0f}"


def calculate_margin(selling_price: float, landed_cost: float) -> float:
    if selling_price == 0:
        return 0.0
    return round(((selling_price - landed_cost) / selling_price) * 100, 2)


def build_agent_response(agent_name: str, status: str, data: dict) -> dict:
    return {
        "agent": agent_name,
        "status": status,
        "timestamp": timestamp(),
        "data": data
    }
