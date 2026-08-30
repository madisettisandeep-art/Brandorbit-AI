-- ============================================================
-- BRANDORBIT AI - POSTGRESQL + PGVECTOR PRODUCTION SCHEMA
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- 1. Organizations (Direct, Agency, White-Label)
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    mode VARCHAR(50) NOT NULL DEFAULT 'DIRECT' CHECK (mode IN ('DIRECT', 'AGENCY', 'WHITE_LABEL')),
    logo_url TEXT,
    plan_id VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Organization Members & RBAC
CREATE TABLE organization_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL,
    email VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_org_members ON organization_members(organization_id, user_id);

-- 3. Workspaces (Tenant Isolation)
CREATE TABLE workspaces (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    is_client_workspace BOOLEAN DEFAULT FALSE,
    client_name VARCHAR(255),
    client_email VARCHAR(255),
    client_contact VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_workspaces_org ON workspaces(organization_id);

-- 4. Brands & Brain Identifiers
CREATE TABLE brands (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    tagline TEXT,
    industry VARCHAR(255) NOT NULL,
    website TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    logo_url TEXT,
    primary_color VARCHAR(50) DEFAULT '#8B5CF6',
    secondary_color VARCHAR(50) DEFAULT '#06B6D4',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_brands_ws_org ON brands(organization_id, workspace_id);

-- 5. Brand Brain Documents & pgvector Embeddings
CREATE TABLE brand_brain_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand_id UUID NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(50) NOT NULL,
    file_size BIGINT NOT NULL,
    storage_path TEXT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'INDEXED',
    extracted_tokens INT DEFAULT 0,
    vector_chunks_count INT DEFAULT 0,
    summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_brand_brain_docs ON brand_brain_documents(brand_id);

CREATE TABLE brand_brain_vector_chunks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    document_id UUID NOT NULL REFERENCES brand_brain_documents(id) ON DELETE CASCADE,
    brand_id UUID NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    token_count INT NOT NULL,
    embedding vector(1536),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_vector_chunks_brand ON brand_brain_vector_chunks(brand_id);

-- 6. Campaigns & AI Marketing Strategy
CREATE TABLE campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand_id UUID NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    goal VARCHAR(100) NOT NULL,
    target_audience TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    offer TEXT NOT NULL,
    cta TEXT NOT NULL,
    duration_days INT NOT NULL DEFAULT 30,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    platforms JSONB NOT NULL,
    languages JSONB NOT NULL,
    strategy_json JSONB NOT NULL,
    status VARCHAR(50) DEFAULT 'ACTIVE',
    budget NUMERIC(12, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_campaigns_brand ON campaigns(brand_id, workspace_id);

-- 7. Content Assets & 30-Day Calendar
CREATE TABLE calendar_content_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    campaign_id UUID REFERENCES campaigns(id) ON DELETE SET NULL,
    brand_id UUID NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    scheduled_time VARCHAR(50),
    platform VARCHAR(50) NOT NULL,
    content_type VARCHAR(50) NOT NULL,
    content_pillar VARCHAR(255),
    topic TEXT NOT NULL,
    hook TEXT NOT NULL,
    objective VARCHAR(100),
    cta TEXT NOT NULL,
    language VARCHAR(50) DEFAULT 'English',
    status VARCHAR(50) DEFAULT 'DRAFT',
    caption TEXT NOT NULL,
    hashtags JSONB,
    visual_url TEXT,
    video_url TEXT,
    carousel_slides JSONB,
    version INT DEFAULT 1,
    version_history JSONB,
    risk_checked BOOLEAN DEFAULT TRUE,
    requires_verification BOOLEAN DEFAULT FALSE,
    published_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_calendar_brand_date ON calendar_content_assets(brand_id, date, status);

-- 8. Video Production Pipeline (Remotion/Canvas/FFmpeg)
CREATE TABLE video_projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand_id UUID NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
    campaign_id UUID REFERENCES campaigns(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    aspect_ratio VARCHAR(20) NOT NULL DEFAULT '9:16',
    total_duration_seconds INT NOT NULL,
    status VARCHAR(50) DEFAULT 'STORYBOARDED',
    render_progress INT DEFAULT 0,
    voice_id VARCHAR(100),
    voice_name VARCHAR(100),
    background_music_track TEXT,
    motion_subtitle_preset VARCHAR(50) DEFAULT 'BOLD_CYBER',
    brand_kit_applied BOOLEAN DEFAULT TRUE,
    final_video_url TEXT,
    thumbnail_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_video_projects_brand ON video_projects(brand_id);

CREATE TABLE video_scenes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES video_projects(id) ON DELETE CASCADE,
    scene_number INT NOT NULL,
    duration_seconds INT NOT NULL,
    visual_prompt TEXT NOT NULL,
    generated_image_url TEXT,
    voiceover_script TEXT NOT NULL,
    on_screen_subtitle TEXT,
    b_roll_keyword VARCHAR(255),
    transition_type VARCHAR(50) DEFAULT 'ZOOM',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_video_scenes_project ON video_scenes(project_id, scene_number);

-- 9. Simple Lead CRM & WhatsApp Conversion Funnel
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand_id UUID NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255),
    company VARCHAR(255),
    source VARCHAR(255) NOT NULL,
    platform VARCHAR(50) NOT NULL,
    campaign_name VARCHAR(255),
    content_topic TEXT,
    status VARCHAR(50) DEFAULT 'NEW' CHECK (status IN ('NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'WON', 'LOST')),
    deal_value NUMERIC(15, 2),
    notes TEXT,
    follow_up_date DATE,
    utm_source VARCHAR(100),
    utm_campaign VARCHAR(100),
    whatsapp_click_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_leads_brand_status ON leads(brand_id, status);

-- 10. Immutable Double-Entry Credit Wallet & Ledger
CREATE TABLE credit_wallets (
    organization_id UUID PRIMARY KEY REFERENCES organizations(id) ON DELETE CASCADE,
    ai_credits BIGINT DEFAULT 100000,
    creative_credits BIGINT DEFAULT 1000,
    video_minutes INT DEFAULT 120,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE credit_ledger (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    wallet_type VARCHAR(50) NOT NULL CHECK (wallet_type IN ('AI_CREDITS', 'CREATIVE_CREDITS', 'VIDEO_MINUTES')),
    amount BIGINT NOT NULL,
    balance_after BIGINT NOT NULL,
    reason TEXT NOT NULL,
    reference_id VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_credit_ledger_org ON credit_ledger(organization_id, created_at DESC);

-- 11. White-Label & Custom Domain Configurations
CREATE TABLE white_label_configurations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID UNIQUE NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    platform_name VARCHAR(255) NOT NULL,
    custom_domain VARCHAR(255),
    is_domain_verified BOOLEAN DEFAULT FALSE,
    logo_url TEXT,
    favicon_url TEXT,
    primary_color VARCHAR(50) DEFAULT '#8B5CF6',
    secondary_color VARCHAR(50) DEFAULT '#06B6D4',
    email_sender VARCHAR(255),
    support_email VARCHAR(255),
    hide_brandorbit_attribution BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_wl_domain ON white_label_configurations(custom_domain);

-- 12. Security Audit Logs
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
    actor VARCHAR(255) NOT NULL,
    action VARCHAR(100) NOT NULL,
    target VARCHAR(255),
    details TEXT,
    ip_address VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
CREATE INDEX idx_audit_org ON audit_logs(organization_id, created_at DESC);
