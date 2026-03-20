import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_PATH = path.join(process.cwd(), "data", "workflow.db");

function seed() {
  const dataDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Remove existing DB to start fresh
  if (fs.existsSync(DB_PATH)) {
    fs.unlinkSync(DB_PATH);
  }

  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  // ─── Create Tables ──────────────────────────────────
  db.exec(`
    CREATE TABLE team_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      avatar_color TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE business_lines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0,
      color TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE horizons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0,
      color TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE workflow_steps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      business_line_id INTEGER NOT NULL REFERENCES business_lines(id),
      horizon_id INTEGER NOT NULL REFERENCES horizons(id),
      name TEXT NOT NULL,
      description TEXT,
      pain_points TEXT,
      automation_highlights TEXT,
      status TEXT NOT NULL DEFAULT 'not_started',
      sort_order INTEGER NOT NULL DEFAULT 0,
      percent_complete INTEGER NOT NULL DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      workflow_step_id INTEGER NOT NULL REFERENCES workflow_steps(id),
      title TEXT NOT NULL,
      description TEXT,
      status TEXT NOT NULL DEFAULT 'backlog',
      priority TEXT NOT NULL DEFAULT 'medium',
      owner_id INTEGER REFERENCES team_members(id),
      due_date TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE initiatives (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      business_line_id INTEGER REFERENCES business_lines(id),
      horizon_id INTEGER REFERENCES horizons(id),
      status TEXT NOT NULL DEFAULT 'planned',
      start_date TEXT,
      target_date TEXT,
      percent_complete INTEGER NOT NULL DEFAULT 0,
      investment_area TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // ─── Seed Team Members ──────────────────────────────
  const insertTeam = db.prepare(
    `INSERT INTO team_members (name, role, avatar_color) VALUES (?, ?, ?)`
  );
  insertTeam.run("Reece", "Integrator", "#3b82f6");
  insertTeam.run("Jordan", "CEO", "#10b981");
  insertTeam.run("Priyam", "AI, Automation & Dev", "#f59e0b");

  // ─── Seed Business Lines ────────────────────────────
  const insertBL = db.prepare(
    `INSERT INTO business_lines (name, slug, description, sort_order, color) VALUES (?, ?, ?, ?, ?)`
  );
  insertBL.run("Exit Insights", "exit-insights", "M&A landscape reports that map competitive universes for PE firms. Deep research into sectors, subsectors, and acquisition targets based on client investment theses.", 1, "#D97706");
  insertBL.run("Buy-Side Outreach", "buy-side-outreach", "Full-cycle proprietary deal sourcing across 44 active mandates organized into 4 pods. From client onboarding through owner conversations to deal progression.", 2, "#059669");
  insertBL.run("Fallout / Re-Matching", "fallout-re-matching", "Re-placing sellers who don't match their original buyer with new, better-fit acquirers. 74 active fallout accounts in pipeline.", 3, "#7C3AED");

  // ─── Seed Horizons ──────────────────────────────────
  const insertHz = db.prepare(
    `INSERT INTO horizons (name, slug, description, sort_order, color) VALUES (?, ?, ?, ?, ?)`
  );
  insertHz.run("Today", "today", "Current state — manual processes with some AI tooling", 1, "#78716c");
  insertHz.run("Tomorrow", "tomorrow", "Near-term — AI-augmented workflows (30-day wins)", 2, "#059669");
  insertHz.run("Day After Tomorrow", "day-after-tomorrow", "Vision — fully autonomous intelligence", 3, "#7C3AED");

  // ─── Helper to get IDs ──────────────────────────────
  const getBL = (slug: string) => (db.prepare("SELECT id FROM business_lines WHERE slug = ?").get(slug) as { id: number }).id;
  const getHz = (slug: string) => (db.prepare("SELECT id FROM horizons WHERE slug = ?").get(slug) as { id: number }).id;
  const getTeam = (name: string) => (db.prepare("SELECT id FROM team_members WHERE name = ?").get(name) as { id: number }).id;

  const eiId = getBL("exit-insights");
  const bsId = getBL("buy-side-outreach");
  const frId = getBL("fallout-re-matching");
  const todayId = getHz("today");
  const tomorrowId = getHz("tomorrow");
  const datId = getHz("day-after-tomorrow");
  const reeceId = getTeam("Reece");
  const priyamId = getTeam("Priyam");

  // ─── Seed Workflow Steps ────────────────────────────
  const insertStep = db.prepare(`
    INSERT INTO workflow_steps (business_line_id, horizon_id, name, description, pain_points, automation_highlights, status, sort_order, percent_complete)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  // === EXIT INSIGHTS — TODAY ===
  insertStep.run(eiId, todayId, "Thesis Intake", "Client communicates investment thesis via email or call. Analyst interprets requirements manually, often requiring follow-up clarification.", "Thesis misunderstandings require rework cycles", null, "complete", 1, 100);
  insertStep.run(eiId, todayId, "Research & Sourcing", "Analyst searches UDU, Grata, PitchBook, and ZoomInfo one-by-one, manually compiling target companies into spreadsheets.", "Manual sourcing across multiple platforms — slow, error-prone", null, "complete", 2, 100);
  insertStep.run(eiId, todayId, "Tagging & Categorization", "Each company is manually tagged by sector, subsector, size, geography, and other attributes. Highly time-intensive.", "Highly time-intensive manual work", null, "complete", 3, 100);
  insertStep.run(eiId, todayId, "QA & Validation", "Senior team reviews for accuracy, duplicate removal, and thesis alignment.", "Time-consuming and error-prone — manual review across large datasets leads to missed duplicates and inconsistent quality", null, "complete", 4, 100);
  insertStep.run(eiId, todayId, "Report Delivery", "Final report delivered as a static PDF or spreadsheet via email.", "Static PDF output — no interactivity, instant obsolescence", null, "complete", 5, 100);

  // === EXIT INSIGHTS — TOMORROW ===
  insertStep.run(eiId, tomorrowId, "Structured Thesis Intake", "Standardized intake form captures thesis parameters cleanly. AI validates completeness and flags ambiguities before work begins.", null, "AI validates completeness and flags ambiguities", "not_started", 1, 0);
  insertStep.run(eiId, tomorrowId, "Automated Multi-Source Sourcing", "AI agents query UDU, Grata, PitchBook, and ZoomInfo in parallel, deduplicating and merging results automatically.", null, "Parallel multi-source data collection eliminates manual search", "not_started", 2, 0);
  insertStep.run(eiId, tomorrowId, "AI-Powered Classification", "Machine learning classifies companies by sector, subsector, size, and thesis fit. Human reviews edge cases only.", null, "AI classification reduces tagging effort by ~80%", "not_started", 3, 0);
  insertStep.run(eiId, tomorrowId, "Interactive Dashboard Delivery", "Reports delivered as interactive dashboards — filterable, sortable, and shareable. Clients explore data directly.", null, "Interactive delivery enables client self-service", "not_started", 4, 0);

  // === EXIT INSIGHTS — DAY AFTER TOMORROW ===
  insertStep.run(eiId, datId, "Conversational Thesis Builder", "AI engages the client in a structured dialogue, probing for nuances, refining parameters, and confirming scope — replacing email chains entirely.", null, "Zero-latency thesis intake via conversational AI", "not_started", 1, 0);
  insertStep.run(eiId, datId, "Continuous Landscape Engine", "Always-on system monitors target databases for new matches, ownership changes, and market signals. The landscape is never stale.", null, "Persistent monitoring — landscapes never go stale", "not_started", 2, 0);
  insertStep.run(eiId, datId, "Self-Validating Intelligence Layer", "AI cross-references multiple sources to auto-validate data accuracy, flag discrepancies, and maintain confidence scores.", null, "Self-validating data with confidence scoring", "not_started", 3, 0);
  insertStep.run(eiId, datId, "Living Interactive Report", "Reports are persistent, real-time dashboards that update automatically. Clients receive proactive alerts on thesis-relevant changes.", null, "Real-time dashboards with proactive alerts", "not_started", 4, 0);

  // === BUY-SIDE OUTREACH — TODAY ===
  insertStep.run(bsId, todayId, "Client Engagement", "Kick-off calls define mandate parameters. Requirements often evolve over multiple conversations, creating scope uncertainty.", "Requirements evolve, creating scope uncertainty", null, "complete", 1, 100);
  insertStep.run(bsId, todayId, "Iterative Research", "Research team manually builds target lists using UDU, Grata, PitchBook, and ZoomInfo. Multiple rounds of refinement needed.", "Manual research cycles slow time-to-outreach significantly", null, "complete", 2, 100);
  insertStep.run(bsId, todayId, "Client Clearance", "Target lists sent to client for approval/exclusions. Back-and-forth adds days to weeks.", "Back-and-forth adds days to weeks", null, "complete", 3, 100);
  insertStep.run(bsId, todayId, "CRM Loading & Cadence Setup", "Approved targets manually loaded into Salesforce and SalesLoft. Data formatting, deduplication, and cadence configuration consume significant rep time.", "MAJOR bottleneck — formatting, dedup, finding POC, loading into SF with custom fields", null, "complete", 4, 100);
  insertStep.run(bsId, todayId, "Multi-Channel Outreach", "Reps execute email, phone, and LinkedIn outreach via SalesLoft cadences. Personalization is limited by volume constraints.", "Limited personalization at scale", null, "complete", 5, 100);
  insertStep.run(bsId, todayId, "Owner Conversations", "Reps engage interested owners in discovery calls. Notes are manually logged.", null, null, "complete", 6, 100);
  insertStep.run(bsId, todayId, "Deal Progression & Reporting", "Reps manually update Salesforce and compile client reports. Reporting consumes significant time that could be spent selling.", "Client reporting consumes rep time that should be spent on outreach", null, "complete", 7, 100);

  // === BUY-SIDE OUTREACH — TOMORROW ===
  insertStep.run(bsId, tomorrowId, "Structured Client Onboarding", "Standardized intake captures mandate parameters, ideal company profiles, and exclusions upfront. Reduces ambiguity.", null, "Reduces ambiguity with standardized intake", "not_started", 1, 0);
  insertStep.run(bsId, tomorrowId, "Automated Landscape Build", "AI agents query UDU, Grata, PitchBook, and ZoomInfo in parallel. Auto-deduplication and enrichment with firmographic data.", null, "Parallel queries with auto-dedup and enrichment", "not_started", 2, 0);
  insertStep.run(bsId, tomorrowId, "Smart Client Clearance", "AI pre-filters based on known exclusions and client history. Client reviews a cleaner, shorter list with one-click approval.", null, "AI pre-filters for cleaner, faster approval", "not_started", 3, 0);
  insertStep.run(bsId, tomorrowId, "AI-Personalized Outreach", "AI generates personalized email, phone scripts, and LinkedIn messages based on target company research. Auto-loaded into SalesLoft cadences.", null, "Auto-personalized outreach at scale", "not_started", 4, 0);
  insertStep.run(bsId, tomorrowId, "AI Daily Lead Queue", "Each morning, every rep receives a prioritized list of leads tailored to their mandates. Considers prior interactions, suggested method, pre-drafted messaging, market signals.", null, "Eliminates manual prioritization across 50+ mandates", "not_started", 5, 0);
  insertStep.run(bsId, tomorrowId, "AI-Assisted Owner Conversations", "AI provides real-time background research on leads before calls. Call notes auto-summarized and logged to Salesforce.", null, "Real-time background research and auto-logged notes", "not_started", 6, 0);
  insertStep.run(bsId, tomorrowId, "Automated Deal Tracking & Client Reporting", "Pipeline updates auto-generated from activity data. Client reports compiled and sent on schedule with zero manual effort.", null, "Client reporting runs on autopilot", "not_started", 7, 0);

  // === BUY-SIDE OUTREACH — DAY AFTER TOMORROW ===
  insertStep.run(bsId, datId, "Intelligent Client Onboarding", "AI conducts onboarding autonomously, learning client preferences from historical mandates, market context, and conversational intake.", null, "AI learns from historical mandates", "not_started", 1, 0);
  insertStep.run(bsId, datId, "Instant Landscape Materialization", "Pre-indexed, continuously updated databases deliver target lists in seconds. No batch processing — landscapes exist before they're requested.", null, "Landscapes exist before they're requested", "not_started", 2, 0);
  insertStep.run(bsId, datId, "Frictionless Client Clearance", "AI predicts client preferences with high accuracy. Only true edge cases require human review. Approval is near-instant.", null, "Near-instant approval via prediction", "not_started", 3, 0);
  insertStep.run(bsId, datId, "Self-Driving Outreach Sequences", "Autonomous agents manage multi-channel outreach, dynamically adjusting timing, channel, and messaging based on recipient behavior.", null, "Self-driving outreach adapts in real-time", "not_started", 4, 0);
  insertStep.run(bsId, datId, "AI Conversation Command Center", "AI handles initial discovery, qualifies leads, and escalates only high-potential opportunities to human reps with full context packages.", null, "AI handles discovery, reps focus on high-value conversations", "not_started", 5, 0);
  insertStep.run(bsId, datId, "Autonomous Deal Administration", "All CRM updates, document generation, and compliance tracking happen automatically. Zero administrative burden on reps.", null, "Zero admin burden on reps", "not_started", 6, 0);
  insertStep.run(bsId, datId, "Predictive Pipeline Intelligence", "AI forecasts deal probability, identifies stalled opportunities, and recommends actions to maximize close rates across the entire portfolio.", null, "Predictive pipeline replaces reactive management", "not_started", 7, 0);

  // === FALLOUT / RE-MATCHING — TODAY ===
  insertStep.run(frId, todayId, "Seller Enters Fallout", "When a deal collapses, the seller re-enters the pipeline. Rep manually initiates the re-matching process.", null, null, "complete", 1, 100);
  insertStep.run(frId, todayId, "AI Buyer Identification", "Claude project analyzes seller profile and identifies potential alternative buyers. This step works well today — AI matching quality is strong.", null, null, "complete", 2, 100);
  insertStep.run(frId, todayId, "Sequential Buyer Outreach", "Rep contacts potential buyers ONE at a time via email. This is the critical bottleneck — sequential outreach means each failed attempt adds weeks. 74 active fallout accounts waiting.", "Sequential outreach (ONE buyer at a time) — the #1 bottleneck across 74 active accounts. 2 part-time reps handle it, others bypass because too slow.", null, "complete", 3, 100);
  insertStep.run(frId, todayId, "Agreement & Introduction", "Once a buyer expresses interest, rep answers questions, facilitates introductions. Process can restart at any stage if buyer drops.", "High latency kills deals — sellers disengage or find alternatives", null, "complete", 4, 100);

  // === FALLOUT / RE-MATCHING — TOMORROW (HIGHEST PRIORITY) ===
  insertStep.run(frId, tomorrowId, "Auto-Triggered Fallout Detection", "System automatically detects deal fallout from CRM status changes and initiates re-matching workflow immediately.", null, "Auto-triggered detection eliminates manual monitoring", "not_started", 1, 0);
  insertStep.run(frId, tomorrowId, "AI Buyer Matching & Ranking", "AI identifies and ranks potential buyers by fit, likelihood to respond, and acquisition history. Broader pool than today.", null, "Better buyer ranking with broader pool", "not_started", 2, 0);
  insertStep.run(frId, tomorrowId, "Parallel Buyer Outreach", "Multiple buyers contacted simultaneously with personalized outreach. Dramatically reduces time-to-match.", null, "Parallel outreach replaces sequential — 5x faster re-matching", "not_started", 3, 0);
  insertStep.run(frId, tomorrowId, "Fast-Track Agreement & Handoff", "Streamlined process with pre-built context packages ensures new buyer has full background. Minimal ramp-up time.", null, "Context-rich handoffs preserve deal momentum", "not_started", 4, 0);

  // === FALLOUT / RE-MATCHING — DAY AFTER TOMORROW ===
  insertStep.run(frId, datId, "Predictive Fallout Detection", "AI detects deal distress signals before deals officially collapse. Pre-positions alternative buyers proactively.", null, "Predictive detection — re-matching starts before deals fail", "not_started", 1, 0);
  insertStep.run(frId, datId, "Deep Buyer Matching Engine", "Advanced AI analyzes buyer behavior patterns, portfolio gaps, acquisition timing, and strategic fit for superior matching accuracy.", null, "Deep analysis for superior matching", "not_started", 2, 0);
  insertStep.run(frId, datId, "Parallel Autonomous Outreach", "AI-driven agents conduct outreach autonomously to ranked buyer list, handling initial conversations and qualifying interest.", null, "Autonomous outreach handles initial buyer conversations", "not_started", 3, 0);
  insertStep.run(frId, datId, "Instant Agreement & Context-Rich Handoff", "Pre-built deal packages with full history, financials, and context enable buyers to move immediately. Zero ramp-up.", null, "Zero ramp-up handoffs preserve 100% of deal context", "not_started", 4, 0);

  // ─── Seed Initiatives ───────────────────────────────
  const insertInit = db.prepare(`
    INSERT INTO initiatives (name, description, business_line_id, horizon_id, status, start_date, target_date, percent_complete, investment_area)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertInit.run("Parallel Fallout Outreach", "Contact multiple buyers simultaneously instead of one at a time. The #1 priority — 74 active fallout accounts stuck in sequential outreach.", frId, tomorrowId, "active", "2026-03-10", "2026-04-10", 5, "AI Agent Infrastructure");
  insertInit.run("Salesforce Loading Automation", "Auto-format data, identify right POC, and load into Salesforce with custom/standard fields. Eliminate the CRM loading bottleneck.", bsId, tomorrowId, "active", "2026-04-01", "2026-05-15", 0, "Salesforce Automation");
  insertInit.run("AI Daily Lead Queue", "Intelligent daily prioritization system for reps across all mandates. Consider interactions, signals, and mandate changes.", bsId, tomorrowId, "active", "2026-05-01", "2026-06-30", 0, "AI Agent Infrastructure");
  insertInit.run("Interactive Report Platform", "Replace static PDF landscape reports with living, filterable, shareable dashboards for PE clients. Higher quality EI output feeds more mandates downstream.", eiId, tomorrowId, "active", "2026-04-01", "2026-06-15", 0, "Interactive Reporting");
  insertInit.run("Company Overview Automation", "One-click AI-generated company overview documents with financials, contacts, thesis fit. Partially built.", eiId, tomorrowId, "active", "2026-01-15", "2026-04-30", 70, "AI Agent Infrastructure");
  insertInit.run("Fallout Finder Enhancement", "Improve Claude buyer identification quality and add buyer ranking by fit, response likelihood, and acquisition history.", frId, tomorrowId, "active", "2026-02-01", "2026-04-15", 40, "AI Agent Infrastructure");

  // ─── Seed Sample Tasks ──────────────────────────────
  // Get the "Parallel Buyer Outreach" step ID
  const parallelStepId = (db.prepare("SELECT id FROM workflow_steps WHERE name = 'Parallel Buyer Outreach' AND horizon_id = ?").get(tomorrowId) as { id: number }).id;
  const autoDetectStepId = (db.prepare("SELECT id FROM workflow_steps WHERE name = 'Auto-Triggered Fallout Detection'").get() as { id: number }).id;
  const aiRankingStepId = (db.prepare("SELECT id FROM workflow_steps WHERE name = 'AI Buyer Matching & Ranking' AND horizon_id = ?").get(tomorrowId) as { id: number }).id;
  const fastTrackStepId = (db.prepare("SELECT id FROM workflow_steps WHERE name = 'Fast-Track Agreement & Handoff'").get() as { id: number }).id;

  const insertTask = db.prepare(`
    INSERT INTO tasks (workflow_step_id, title, description, status, priority, owner_id, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  // Parallel Buyer Outreach tasks
  insertTask.run(parallelStepId, "Design parallel email outreach templates", "Create personalized email templates that can be sent to multiple buyers simultaneously while maintaining quality", "backlog", "high", reeceId, 1);
  insertTask.run(parallelStepId, "Build multi-buyer email dispatch workflow", "Create system to send personalized outreach to 5-10 buyers in parallel for each fallout deal", "backlog", "high", priyamId, 2);
  insertTask.run(parallelStepId, "Create buyer response tracking system", "Track which buyers respond, their interest level, and automatically flag hot leads", "backlog", "medium", priyamId, 3);
  insertTask.run(parallelStepId, "Test parallel outreach on 5 active fallout deals", "Pilot the parallel approach on 5 current fallout deals and measure time-to-match improvement", "backlog", "high", reeceId, 4);
  insertTask.run(parallelStepId, "Define guardrails for parallel outreach", "Establish rules for how many buyers to contact simultaneously, conflict handling, and escalation", "backlog", "medium", reeceId, 5);

  // Auto-Triggered Fallout Detection tasks
  insertTask.run(autoDetectStepId, "Map Salesforce fallout status fields", "Document all SF fields and status values that indicate a deal has entered fallout", "backlog", "high", priyamId, 1);
  insertTask.run(autoDetectStepId, "Build CRM status change listener", "Create automation that detects when a deal status changes to fallout and triggers re-matching", "backlog", "high", priyamId, 2);
  insertTask.run(autoDetectStepId, "Create fallout notification workflow", "Notify relevant team members immediately when fallout is detected", "backlog", "medium", reeceId, 3);

  // AI Buyer Matching & Ranking tasks
  insertTask.run(aiRankingStepId, "Enhance Claude buyer identification prompts", "Improve the Fallout Finder Claude project to produce better-ranked buyer lists", "backlog", "high", reeceId, 1);
  insertTask.run(aiRankingStepId, "Add buyer response likelihood scoring", "Factor in historical response rates and buyer behavior patterns into ranking", "backlog", "medium", priyamId, 2);
  insertTask.run(aiRankingStepId, "Build buyer fit scoring algorithm", "Create weighted scoring based on thesis alignment, deal size, geography, and sector", "backlog", "medium", priyamId, 3);

  // Fast-Track Agreement tasks
  insertTask.run(fastTrackStepId, "Design context package template", "Create standardized package with deal history, seller info, financials for quick buyer ramp-up", "backlog", "medium", reeceId, 1);
  insertTask.run(fastTrackStepId, "Build automated context package generator", "Auto-populate context packages from Salesforce data, Granola notes, and company overviews", "backlog", "medium", priyamId, 2);

  // Also add some tasks for Company Overview steps
  const overviewStepId = (db.prepare("SELECT id FROM workflow_steps WHERE name = 'AI-Powered Classification'").get() as { id: number }).id;
  insertTask.run(overviewStepId, "Evaluate classification model accuracy", "Test AI classification against manually tagged companies to measure accuracy", "backlog", "medium", priyamId, 1);
  insertTask.run(overviewStepId, "Define sector/subsector taxonomy", "Create standardized taxonomy for consistent AI classification", "backlog", "high", reeceId, 2);

  // Count results
  const counts = {
    teamMembers: (db.prepare("SELECT COUNT(*) as c FROM team_members").get() as { c: number }).c,
    businessLines: (db.prepare("SELECT COUNT(*) as c FROM business_lines").get() as { c: number }).c,
    horizons: (db.prepare("SELECT COUNT(*) as c FROM horizons").get() as { c: number }).c,
    workflowSteps: (db.prepare("SELECT COUNT(*) as c FROM workflow_steps").get() as { c: number }).c,
    tasks: (db.prepare("SELECT COUNT(*) as c FROM tasks").get() as { c: number }).c,
    initiatives: (db.prepare("SELECT COUNT(*) as c FROM initiatives").get() as { c: number }).c,
  };

  console.log(`\nSeeded workflow dashboard database at ${DB_PATH}`);
  console.log(`  Team Members: ${counts.teamMembers}`);
  console.log(`  Business Lines: ${counts.businessLines}`);
  console.log(`  Horizons: ${counts.horizons}`);
  console.log(`  Workflow Steps: ${counts.workflowSteps}`);
  console.log(`  Tasks: ${counts.tasks}`);
  console.log(`  Initiatives: ${counts.initiatives}`);

  db.close();
}

seed();
