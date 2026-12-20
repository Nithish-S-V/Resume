const SHOWCASE_ITEMS = [
  {
    title: "Demand Planning Consolidated Report",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Replaced a slow ECC batch-job-to-table MRP run with real-time RFC-enabled parallel processing in S/4HANA.",
    highlights: [
      "In ECC, a heavy MRP BAPI ran too slowly for large datasets, forcing a background job to pre-populate a staging table.",
      "Re-engineered the S/4HANA logic using RFC-mode parallel processing to split and execute multiple worker calls concurrently.",
      "Delivered live, on-demand calculations directly to the Fiori reporting frontend."
    ],
    tech: ["RFC Parallel Processing", "OData V2", "SAPUI5", "MRP / BOM", "ABAP 7.5x"]
  },
  {
    title: "Recon Priority Monitor",
    module: "OTC",
    type: "RAP / Fiori",
    summary: "100% backend-driven Fiori Elements Grid Table app built entirely through OData V4 and CDS UI annotations—zero custom frontend code.",
    highlights: [
      "Chose OData V4 specifically to drive the entire Grid Table UI from backend CDS annotations without writing custom UI5 code.",
      "Evaluated multi-page UI navigation, found it required heavy standard-like overhead for a custom object, and simplified to a crisp single-page app.",
      "Used SADL Virtual Elements for non-table calculated fields such as long texts fetched via READ_TEXT."
    ],
    tech: ["OData V4", "CDS Annotations", "Grid Table", "SADL Virtual Elements", "Zero-UI5 Build"]
  },
  {
    title: "Portal User Maintenance App",
    module: "OTC",
    type: "RAP / Fiori",
    summary: "Modern S/4HANA maintenance app replacing legacy SM30 / dedicated TCode table maintenance for Portal, Customer, and Vendor users.",
    highlights: [
      "Replaced classic SM30 maintenance with a clean, self-service multi-tab Fiori application.",
      "Equipped with sap.ui.table Grid Table, View Personalization (sap.m.p13n.Engine), and Excel Export.",
      "Backed by RAP services exposed over OData V2."
    ],
    tech: ["RAP", "SAPUI5", "p13n Engine", "OData V2", "Grid Table"]
  },
  {
    title: "Credit & Debit Memo Flexible Workflows",
    module: "OTC",
    type: "Workflow",
    summary: "Extended S/4HANA Flexible Workflows for Credit Memo & Debit Memo Request approvals using Custom Logic BAdIs and Responsibility Management.",
    highlights: [
      "Implemented custom evaluation metrics inside Custom Logic BAdIs for workflow condition checks.",
      "Used Manage Responsibility Rules (the modern equivalent of Classical Workflow agents) and linked them to workflows via Manage Responsibility Contexts.",
      "Avoided manual approver maintenance inside the Responsibility Rules app; learned the hard way that renaming an active rule locks publish/delete lifecycle actions."
    ],
    tech: ["Flexible Workflow", "Custom Logic BAdI", "Responsibility Rules", "Responsibility Contexts", "My Inbox"]
  },
  {
    title: "Order Monitor App",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "End-to-end reconditioning monitor displaying AVC model-level data and merging all related PDFs into one packet for recipients.",
    highlights: [
      "Tracks the full reconditioning lifecycle with model-level visibility sourced from Advanced Variant Configuration (AVC).",
      "Consolidates multiple reconditioning PDFs into a single merged PDF bundle that can be sent directly to a target recipient.",
      "Redesigned on an Unmanaged RAP Custom Entity with a clean, flat Fiori structure."
    ],
    tech: ["Unmanaged RAP CE", "AVC", "PDF Merge", "SAPUI5", "OData V2"]
  },
  {
    title: "Pink Sheet App",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "All-in-one shop-floor execution app handling Confirmation, Goods Issue, Goods Receipt, and Delivery—with Sales Order rolling comments.",
    highlights: [
      "Streamlined end-to-end execution into a single app: Production Order Confirmation, Goods Issue, Goods Receipt, and Delivery.",
      "Implemented rolling comments stored cleanly as long text at the Sales Order level so context stays with the order.",
      "Integrated directly with S/4HANA RAP services and BAPIs."
    ],
    tech: ["Unmanaged RAP CE", "BAPI Confirmations", "Long Text", "SAPUI5", "PP / SD"]
  },
  {
    title: "Planning BOM",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Recalculates and replaces planning BOMs—migrating away from fragile ECC IDoc-based BOM creation to clean S/4HANA BAPIs.",
    highlights: [
      "Process deletes existing planning BOMs and recreates updated versions from fresh calculations.",
      "Replaced ECC's headache-prone IDoc creation pattern with direct, maintainable S/4HANA BAPIs.",
      "Gained a memorable testing lesson on verifying functional test-data safety before running delete-and-recreate flows."
    ],
    tech: ["RAP", "BAPI", "IDoc → BAPI Migration", "CDS", "OO-ABAP"]
  },
  {
    title: "Parts Request & Parts Return",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Shop-floor app supporting bulk part additions and returns—solved a BAPI zero-return error cleanly through configuration.",
    highlights: [
      "Enables shop-floor users to request parts (including bulk additions) and return unused components.",
      "When calling the BAPI to set returned quantities to zero triggered a blocking error, traced it to message control rather than hacking custom code.",
      "Resolved cleanly by adjusting the message configuration (OPJB) with functional alignment."
    ],
    tech: ["RAP", "BAPI", "OPJB Message Control", "SAPUI5", "Customer Includes"]
  },
  {
    title: "Helmet Discrepancy Classical Workflow",
    module: "MPP / PP",
    type: "Workflow",
    summary: "Built a Classical ABAP Workflow for Count & Condition / Sales Order discrepancy handling (built end-to-end, pending rollout).",
    highlights: [
      "Designed and implemented the Classical Workflow triggers and handling steps for individual helmet discrepancies.",
      "Packaged Workbench and Customizing transports cleanly for future activation."
    ],
    tech: ["Classical Workflow", "OO-ABAP", "SE09 / SE10", "PP / SD"]
  },
  {
    title: "RFUI Shop-Floor Transactions",
    module: "EWM",
    type: "RFUI",
    summary: "Two RFUI builds including an iterative standard EWM RF packing screen enhancement evolving week by week.",
    highlights: [
      "Week 1: Added a custom packing button assigning Handling Units (HUs) and writing AL11 label-print files.",
      "Week 2: Extended the screen to support bulk carton packing.",
      "Week 3: Automated serial-number selection inside the packing workflow.",
      "Week 4: Refactored single-record SELECT logic to properly handle multi-line deliveries and exclude non-target items."
    ],
    tech: ["RFUI (16×20)", "EWM Enhancement", "HU Packing", "AL11", "Serial Numbers"]
  },
  {
    title: "Dunning Notices — SmartForms to Adobe Forms",
    module: "RTR",
    type: "Form",
    summary: "Reverse-engineered 3 FBMP-configured ECC SmartForms (4 dunning levels) and consolidated them into 2 S/4HANA Adobe Forms.",
    highlights: [
      "Extracted business logic buried directly inside SmartForm table/text code blocks, mixing SO10 texts and hardcoded strings.",
      "Consolidated 3 ECC forms into 2 S/4HANA Adobe Forms by handling A/B sales-org variations in interface code initialization.",
      "Solved standard dunning form binding by cloning a standard dunning form's interface import signature into the custom forms."
    ],
    tech: ["Adobe Forms", "SmartForms (analysis)", "FBMP", "SO10", "FI-AR Dunning"]
  },
  {
    title: "Financial Plan Converter App",
    module: "RTR",
    type: "RAP / Fiori",
    summary: "First-ever pure-frontend Fiori app (no custom backend) converting column-based templates into row-based data for app F1711.",
    highlights: [
      "Built purely in SAPUI5 with zero custom backend dependency—fast, lightweight, and easy to maintain.",
      "Transforms column-oriented finance sheets into row-based upload format accepted by standard SAP app F1711."
    ],
    tech: ["SAPUI5", "Pure Frontend", "Excel / CSV Transform", "F1711", "BAS"]
  },
  {
    title: "MTO Purchasing Dashboard (TCode-as-a-Tile)",
    module: "PTP",
    type: "Interface",
    summary: "Central Make-to-Order PR-to-PO cockpit exposed as a Fiori TCode-as-a-Tile supporting both dashboard monitoring and background conversion.",
    highlights: [
      "Single entry point for the full PTP Make-to-Order PR-to-PO process—used interactively as a dashboard and in background mode.",
      "Maintained BAdI enhancements and coordinated cross-stream transport prerequisites prior to import."
    ],
    tech: ["TCode-as-a-Tile", "BAdI", "Background Jobs", "MM / PTP", "MTO"]
  },
  {
    title: "OTC / Hybris Interfaces (Support)",
    module: "OTC",
    type: "Interface",
    summary: "Supported minor fixes and edge-case troubleshooting across OTC and Hybris integration objects.",
    highlights: [
      "Investigated and resolved small production/testing errors to keep integration flows moving smoothly."
    ],
    tech: ["OData V2", "RFC / BAPI", "Troubleshooting", "OTC"]
  },
  {
    title: "Sales Order–to–Decal Order Enhancement",
    module: "OTC",
    type: "Enhancement",
    summary: "Replaced an ECC batch-job report that cross-updated reference fields between Reconditioning Sales Orders and Decal Sales Orders.",
    highlights: [
      "In ECC, a batch job periodically updated the reference link bidirectionally between Recon SO and Decal SO.",
      "Moved the linking logic into a clean, maintainable S/4HANA enhancement."
    ],
    tech: ["Enhancements", "SD / OTC", "ABAP 7.5x"]
  }
];

const state = {
  module: "All",
  type: "All",
  query: ""
};

const modules = ["All", "OTC", "MPP / PP", "EWM", "PTP", "RTR"];
const types = ["All", "RAP / Fiori", "Workflow", "Interface", "Enhancement", "Form", "RFUI"];

function createFilterPills(containerId, values, stateKey) {
  const container = document.getElementById(containerId);
  values.forEach((value) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill" + (state[stateKey] === value ? " active" : "");
    btn.textContent = value;
    btn.addEventListener("click", () => {
      state[stateKey] = value;
      container.querySelectorAll(".filter-pill").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      renderShowcase();
    });
    container.appendChild(btn);
  });
}

function renderShowcase() {
  const grid = document.getElementById("showcaseGrid");
  const count = document.getElementById("showcaseCount");
  const q = state.query.trim().toLowerCase();

  const filtered = SHOWCASE_ITEMS.filter((item) => {
    const matchModule = state.module === "All" || item.module === state.module;
    const matchType = state.type === "All" || item.type === state.type;
    const haystack = [item.title, item.module, item.type, item.summary, ...item.highlights, ...item.tech]
      .join(" ")
      .toLowerCase();
    const matchQuery = !q || haystack.includes(q);
    return matchModule && matchType && matchQuery;
  });

  count.textContent = `${filtered.length} ${filtered.length === 1 ? "story" : "stories"}`;
  grid.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "fiori-card";
    empty.style.gridColumn = "1 / -1";
    empty.innerHTML = `<p class="summary-text">No stories match your current filter. Try clearing the search box or switching to <strong>All</strong>.</p>`;
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "showcase-card";
    card.innerHTML = `
      <div class="card-top-row">
        <span class="status-pill status-info">${item.module}</span>
        <span class="card-type-label">${item.type}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="tag-list">
        ${item.tech.slice(0, 4).map((t) => `<span class="skill-tag">${t}</span>`).join("")}
      </div>
    `;
    card.addEventListener("click", () => openModal(item));
    grid.appendChild(card);
  });
}

// Detail Modal
const modal = document.getElementById("detailModal");
function openModal(item) {
  document.getElementById("modalModule").textContent = item.module;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalType").textContent = item.type;
  document.getElementById("modalSummary").textContent = item.summary;

  const ul = document.getElementById("modalHighlights");
  ul.innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join("");

  const tech = document.getElementById("modalTech");
  tech.innerHTML = item.tech.map((t) => `<span class="skill-tag">${t}</span>`).join("");

  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalDone").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// Search
document.getElementById("searchInput").addEventListener("input", (e) => {
  state.query = e.target.value;
  renderShowcase();
});

// Theme Toggle (Morning / Evening Horizon)
const themeBtn = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const isEvening = theme === "evening";
  themeIcon.textContent = isEvening ? "☀" : "☾";
  themeLabel.textContent = isEvening ? "Morning Horizon" : "Evening Horizon";
  try {
    localStorage.setItem("fiori-resume-theme", theme);
  } catch (_) {}
}

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "evening" ? "morning" : "evening");
});

try {
  const saved = localStorage.getItem("fiori-resume-theme");
  if (saved === "evening" || saved === "morning") applyTheme(saved);
} catch (_) {}

// Print / Save 1-Page ATS PDF
function triggerPrint() {
  window.print();
}
document.getElementById("printBtn").addEventListener("click", triggerPrint);
document.getElementById("headerPrintBtn").addEventListener("click", triggerPrint);
document.getElementById("footerPrintBtn").addEventListener("click", triggerPrint);

// Sticky Anchor Tab Navigation
const tabs = document.querySelectorAll(".anchor-tab");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = document.getElementById(tab.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// Update active tab on scroll
const sections = Array.from(tabs).map((t) => document.getElementById(t.dataset.target)).filter(Boolean);
const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting);
    if (visible) {
      tabs.forEach((t) => t.classList.toggle("active", t.dataset.target === visible.target.id));
    }
  },
  { rootMargin: "-120px 0px -65% 0px", threshold: 0 }
);
sections.forEach((sec) => observer.observe(sec));

// Initialize
createFilterPills("moduleFilters", modules, "module");
createFilterPills("typeFilters", types, "type");
renderShowcase();
