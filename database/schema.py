CREATE_TABLES_SQL = """
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT,
    description TEXT,
    features TEXT,
    target_price_min REAL,
    target_price_max REAL,
    recommended_price REAL,
    key_materials TEXT,
    competitor_gap TEXT,
    customer_pain_points TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS suppliers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    supplier_name TEXT NOT NULL,
    location TEXT,
    cluster TEXT,
    moq INTEGER,
    estimated_price_per_unit REAL,
    lead_time_days INTEGER,
    materials TEXT,
    specialization TEXT,
    contact_info TEXT,
    rating REAL,
    notes TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cost_models (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_name TEXT,
    manufacturing_cost REAL,
    packaging_cost REAL,
    shipping_cost REAL,
    platform_fee REAL,
    payment_processing_fee REAL,
    returns_provision REAL,
    marketing_cac_placeholder REAL,
    total_landed_cost REAL,
    recommended_selling_price REAL,
    gross_margin_percent REAL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS brand_concepts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    brand_name TEXT NOT NULL,
    tagline TEXT,
    positioning_statement TEXT,
    brand_voice TEXT,
    target_audience TEXT,
    color_palette TEXT,
    packaging_concept TEXT,
    brand_archetype TEXT,
    score REAL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS marketing_strategies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    campaign_name TEXT,
    target_segment TEXT,
    channel TEXT,
    ad_copy_hook TEXT,
    campaign_concept TEXT,
    influencer_strategy TEXT,
    content_themes TEXT,
    estimated_budget REAL,
    estimated_reach INTEGER,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS analytics_metrics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    metric_name TEXT NOT NULL,
    metric_value REAL,
    metric_unit TEXT,
    category TEXT,
    period TEXT,
    notes TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS agent_runs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    agent_name TEXT NOT NULL,
    status TEXT,
    output_summary TEXT,
    run_duration_seconds REAL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
"""
