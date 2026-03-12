import json
from database.db import insert_row
from utils.logger import get_logger
from utils.helpers import build_agent_response
from utils.data_sources import fetch_google_sheet

logger = get_logger("supplier_sourcing_agent")

SUPPLIER_DATA = [
    {
        "supplier_name": "Agra Sole Works",
        "location": "Agra, Uttar Pradesh",
        "cluster": "Agra Footwear Cluster",
        "moq": 500,
        "estimated_price_per_unit": 280,
        "lead_time_days": 21,
        "materials": "Rubber outsole, EVA midsole, synthetic leather",
        "specialization": "Open sandals, chappals, casual footwear",
        "contact_info": "agrasole@example.com | +91-562-XXXXXX",
        "rating": 4.2,
        "notes": "Strong in volume manufacturing, good EVA quality"
    },
    {
        "supplier_name": "Chennai Comfort Footwear",
        "location": "Chennai, Tamil Nadu",
        "cluster": "Ambur-Chennai Cluster",
        "moq": 300,
        "estimated_price_per_unit": 320,
        "lead_time_days": 18,
        "materials": "TPU straps, contoured EVA, anti-slip rubber",
        "specialization": "Premium sandals, ergonomic footwear",
        "contact_info": "ccf@example.com | +91-44-XXXXXX",
        "rating": 4.6,
        "notes": "Excellent for ergonomic designs, slightly higher cost"
    },
    {
        "supplier_name": "Kolhapur Craftsmen Co.",
        "location": "Kolhapur, Maharashtra",
        "cluster": "Kolhapur Chappal Cluster",
        "moq": 200,
        "estimated_price_per_unit": 260,
        "lead_time_days": 25,
        "materials": "Genuine leather, rubber sole, handcrafted straps",
        "specialization": "Kolhapuri chappals, leather sandals",
        "contact_info": "kolhapurcrafts@example.com | +91-231-XXXXXX",
        "rating": 4.0,
        "notes": "Good for heritage-style designs, artisanal quality"
    },
    {
        "supplier_name": "Kanpur PU Molders",
        "location": "Kanpur, Uttar Pradesh",
        "cluster": "Kanpur Leather Cluster",
        "moq": 1000,
        "estimated_price_per_unit": 220,
        "lead_time_days": 15,
        "materials": "PU foam, rubber, synthetic upper",
        "specialization": "Mass production sandals, flip-flops",
        "contact_info": "kanpurpu@example.com | +91-512-XXXXXX",
        "rating": 3.8,
        "notes": "Best for scale, lower per-unit cost, less customization"
    },
    {
        "supplier_name": "Rajasthan Footcraft",
        "location": "Jodhpur, Rajasthan",
        "cluster": "Jodhpur Leather Cluster",
        "moq": 150,
        "estimated_price_per_unit": 295,
        "lead_time_days": 28,
        "materials": "Camel leather, jute, rubber sole",
        "specialization": "Ethnic sandals, summer footwear",
        "contact_info": "rajfootcraft@example.com | +91-291-XXXXXX",
        "rating": 4.1,
        "notes": "Unique materials, ideal for seasonal/ethnic collections"
    }
]

def run() -> dict:
    logger.info("Running Supplier Sourcing Agent...")

    sheet_data = fetch_google_sheet()
    suppliers = SUPPLIER_DATA.copy()
    using_sheet = False

    if sheet_data.get("status") == "live" and sheet_data.get("data"):
        try:
            custom = []
            for row in sheet_data["data"]:
                if row.get("supplier_name"):
                    custom.append({
                        "supplier_name": row.get("supplier_name", ""),
                        "location": row.get("location", ""),
                        "cluster": row.get("cluster", ""),
                        "moq": int(row.get("moq", 0)),
                        "estimated_price_per_unit": float(row.get("estimated_price_per_unit", 0)),
                        "lead_time_days": int(row.get("lead_time_days", 0)),
                        "materials": row.get("materials", ""),
                        "specialization": row.get("specialization", ""),
                        "contact_info": row.get("contact_info", ""),
                        "rating": float(row.get("rating", 0)),
                        "notes": row.get("notes", "")
                    })
            if custom:
                suppliers = custom
                using_sheet = True
                logger.info(f"Using {len(suppliers)} suppliers from Google Sheet")
        except Exception as e:
            logger.warning(f"Could not parse sheet supplier data: {e}")

    for supplier in suppliers:
        insert_row("suppliers", supplier)

    recommended = min(suppliers, key=lambda x: x["estimated_price_per_unit"] / max(x["rating"], 0.1))

    output = {
        "total_suppliers_identified": len(suppliers),
        "recommended_supplier": recommended["supplier_name"],
        "recommended_reason": "Best price-to-quality ratio for MVP launch",
        "using_live_sheet": using_sheet,
        "sheet_status": sheet_data.get("status"),
        "suppliers": suppliers,
        "sourcing_strategy": [
            "Start with Chennai Comfort Footwear for first 300-unit trial run",
            "Negotiate 60-day payment terms after first order",
            "Get 3 samples per design before bulk order",
            "Add Agra Sole Works as backup supplier at scale",
            "Consider Kolhapur for premium SKU differentiation"
        ]
    }

    logger.info("Supplier Sourcing Agent completed.")
    return build_agent_response("supplier_sourcing", "success", output)
