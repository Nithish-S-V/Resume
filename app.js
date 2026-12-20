const SHOWCASE_ITEMS = [
  {
    title: "Demand Planning Consolidated Report",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Replaced a slow ECC batch-job-to-table MRP run with real-time asynchronous RFC parallel processing in S/4HANA.",
    highlights: [
      "In ECC, a heavy MRP BAPI ran too slowly for large datasets, forcing a background job to pre-populate a staging table.",
      "Re-engineered in S/4HANA using asynchronous RFC parallel processing (STARTING NEW TASK in parallel_generators, 50 records/task) with callback synchronization and 30s timeout guards.",
      "Parallelized both multi-level BOM explosions (CS_BOM_EXPL_MAT_V2) and MRP stock/requirements reads (MD_STOCK_REQUIREMENTS_LIST_API), served through a paged RAP Custom Entity and Freestyle SAPUI5 app."
    ],
    tech: ["RFC Parallel Processing", "CS_BOM_EXPL_MAT_V2", "MD_STOCK_REQUIREMENTS_LIST_API", "RAP Custom Entity", "SAPUI5"]
  },
  {
    title: "Recon Priority Monitor",
    module: "OTC",
    type: "RAP / Fiori",
    summary: "100% backend-driven Fiori Elements Grid Table app built with Draft-enabled RAP, AMDP, and OData V4/V2 CDS annotations—zero custom frontend code.",
    highlights: [
      "Managed RAP Business Object (strict 2) with Draft handling, unmanaged save, optimistic locking (etag), and bound actions for bulk priority assignment.",
      "Chose OData V4 to drive the entire Grid Table UI through CDS Metadata Extensions without custom UI5 code; simplified multi-page navigation down to a fast single-page layout.",
      "Used AMDP pushdown plus SADL Virtual Elements (IF_SADL_EXIT_CALC_ELEMENT_READ) to compute partner details, equipment counts, status flags, and 6 header long texts via READ_TEXT."
    ],
    tech: ["OData V4 / V2", "RAP (Draft)", "CDS Annotations", "AMDP", "SADL Virtual Elements"]
  },
  {
    title: "Portal User Maintenance App",
    module: "OTC",
    type: "RAP / Fiori",
    summary: "Modern 3-tab Fiori maintenance app replacing legacy SM30 / dedicated TCode table maintenance for Portal, Customer, and Vendor users.",
    highlights: [
      "Built on sap.f.DynamicPage with FilterBar, SegmentedButton tabs (General, Customer, Vendor Portal Users), and a single schema-mapped controller supporting multi-entity Create/Edit/Delete.",
      "Integrated sap.ui.table.Table (Grid Table with MultiToggle), sap.m.p13n.Engine View/Column personalization, and client-side Excel export (sap.ui.export.Spreadsheet).",
      "Bound to OData V2 with $batch and TwoWay binding, maintaining clean dirty/deleted row buffers for mass saves."
    ],
    tech: ["SAPUI5", "p13n Engine", "Grid Table", "OData V2 ($batch)", "Excel Export"]
  },
  {
    title: "Credit & Debit Memo Flexible Workflows",
    module: "OTC",
    type: "Workflow",
    summary: "Extended S/4HANA Flexible Workflows (WS02000029 & WS01800202) using Custom Logic BAdIs and dynamic Responsibility Management.",
    highlights: [
      "Implemented IF_SD_APM_SET_APPROVAL_REASON for approval triggers and SWF_PROCESS_WORKFLOW_CONDITION BAdIs evaluating net-value brackets (<1.5K, 1.5K–3K, 3K–20K, 20K–50K, >50K) and order-reason rules.",
      "Used RSM_ES_RESPONSIBILITY_RULE (Manage Responsibility Rules & Contexts) to resolve approvers dynamically into My Inbox (F2353) without manual approver table maintenance.",
      "Lesson learned: renaming an active rule in Manage Responsibility Rules locks its lifecycle actions (publish/delete)—always validate naming before activation."
    ],
    tech: ["Flexible Workflow", "Custom Logic BAdI", "Responsibility Rules", "Responsibility Contexts", "My Inbox (F2353)"]
  },
  {
    title: "Order Monitor App",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "End-to-end reconditioning monitor on a flat RAP Custom Entity with AVC configuration details and merged PDF spooling.",
    highlights: [
      "Merges 3 Adobe Form PDF streams (Summary, Detail, and Production Order) into a single combined PDF using CL_RSPO_PDF_MERGE and ADS_CREATE_PDF_SPOOLJOB.",
      "Enriches Advanced Variant Configuration (AVC) characteristics via VC_I_GET_CONFIGURATION (with header-to-child fallback), READ_TEXT, and STATUS_TEXT_EDIT.",
      "Redesigned from Master-Detail into a flat Unmanaged RAP Custom Entity with on-demand PDF stream preview actions and print-tracking updates."
    ],
    tech: ["Unmanaged RAP CE", "CL_RSPO_PDF_MERGE", "AVC", "Adobe Forms", "SAPUI5"]
  },
  {
    title: "Pink Sheet App",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "All-in-one shop-floor execution app: Confirmation, Goods Issue, Goods Receipt, Delivery, email dispatch, and Sales Order rolling comments.",
    highlights: [
      "Executes end-to-end production transactions with commit/rollback safety: BAPI_PRODORDCONF_CREATE_TT, BAPI_GOODSMVT_CREATE (Mvt 261/101), BAPI_OUTB_DELIVERY_CREATE_SLS, and EWM PMR staging.",
      "Implements rolling comments persisted directly as Sales Order long text via READ_TEXT, SAVE_TEXT, and COMMIT_TEXT.",
      "Generates and dispatches Adobe Form PDFs as email attachments via CL_BCS (Base64 decode + xstring-to-binary conversion)."
    ],
    tech: ["Unmanaged RAP CE", "BAPI_PRODORDCONF", "BAPI_GOODSMVT_CREATE", "SAVE_TEXT / READ_TEXT", "CL_BCS"]
  },
  {
    title: "Planning BOM",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Deletes and recreates calculated planning BOMs—migrating away from fragile ECC IDoc creation to direct S/4HANA BOM APIs.",
    highlights: [
      "Replaced ECC's legacy IDoc-based BOM creation pattern with direct CSAP_MAT_BOM_DELETE and CSAP_MAT_BOM_CREATE calls wrapped with CALO_INIT_API / CALO_LOG_READ_MESSAGES.",
      "Explodes multi-level BOM hierarchies via CS_BOM_EXPL_MAT_V2_RFC while handling external VALID_FROM formatting and UoM mapping cleanly.",
      "Memorable testing lesson: double-check functional test-data safety before executing delete-and-recreate BOM flows."
    ],
    tech: ["CSAP_MAT_BOM_CREATE", "CSAP_MAT_BOM_DELETE", "IDoc → API Migration", "RAP", "OO-ABAP"]
  },
  {
    title: "Parts Request & Parts Return",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Shop-floor app supporting bulk component additions, EWM staging, and returns—resolved a BAPI zero-return block via OPJB config.",
    highlights: [
      "Handles bulk component additions with order locking, CO_XT_COMPONENT_ADD / CO_ZV_ORDER_POST, and EWM staging via BAPI_PRODORD_WM_MAT_STAGING.",
      "Manages component return/reduction flows including warehouse task creation (/SCWM/TO_CREATE) and safe rollback handling.",
      "Resolved a blocking BAPI error when returning quantities to zero cleanly through message-control configuration (OPJB) instead of hardcoding workarounds."
    ],
    tech: ["CO_XT_COMPONENT_ADD", "/SCWM/TO_CREATE", "OPJB Message Control", "RAP", "SAPUI5"]
  },
  {
    title: "Helmet Discrepancy Classical Workflow",
    module: "MPP / PP",
    type: "Workflow",
    summary: "Built a Classical ABAP Workflow for Count & Condition / Sales Order discrepancy handling (complete and transport-ready, pending rollout).",
    highlights: [
      "Designed and implemented Classical Workflow triggers and handling steps for individual helmet reconditioning discrepancies.",
      "Packaged paired Workbench and Customizing transports cleanly for future activation."
    ],
    tech: ["Classical Workflow", "OO-ABAP", "SE09 / SE10", "PP / SD"]
  },
  {
    title: "EWM RF Packing & BarTender Labeling",
    module: "EWM",
    type: "RFUI",
    summary: "Iterative standard EWM RF packing screen enhancement evolving across 4 weekly releases—HU packing, bulk mode, serials, and multi-line stock.",
    highlights: [
      "Week 1: Added custom packing action assigning HUs via /SCWM/CL_WM_PACKING and writing BarTender label files directly to AL11 (OPEN DATASET / TRANSFER).",
      "Week 2: Extended screen for bulk pre-existing empty HU packing keyed via /SCWM/IDENT.",
      "Week 3: Added automated serial-number capture inside RF loop screens with cursor auto-advance.",
      "Week 4: Replaced single-record reads with multi-stock FOR ALL ENTRIES lookups across /SCWM/AQUA and /SCWM/QUAN to support multi-line deliveries."
    ],
    tech: ["/SCWM/CL_WM_PACKING", "RFUI (16×20)", "AL11", "HU & Serial Mgmt", "EWM Enhancement"]
  },
  {
    title: "RF Group / Ungroup Production Orders",
    module: "MPP / PP",
    type: "RFUI",
    summary: "RFUI transaction and Fiori-ready backend enabling shop-floor operators to group and ungroup production orders rapidly.",
    highlights: [
      "Built 2-step RFUI interaction flow plus RAP Custom Entity behavior layer.",
      "Updates production order grouping attributes via BAPI_PRODORD_CHANGE with explicit commit/rollback safety."
    ],
    tech: ["RFUI", "RAP Custom Entity", "BAPI_PRODORD_CHANGE", "PP / WM"]
  },
  {
    title: "RF Equipment Reconfiguration & Recon Move",
    module: "MPP / PP",
    type: "RFUI",
    summary: "Revamped RFUI transaction resolving RFID → Equipment → Player Partner links and updating serial equipment records safely.",
    highlights: [
      "Traces equipment and player Business Partner chains across EQUI, IHPA, and BUT000.",
      "Validates material mismatches against configurable materials and updates Equipment Serial Data via BAPI_ITOB structures without altering KMATN."
    ],
    tech: ["RFUI", "BAPI_ITOB", "Equipment / RFID", "Business Partner"]
  },
  {
    title: "Production Order Form — Traditional Helmets",
    module: "MPP / PP",
    type: "Form",
    summary: "S/4HANA Production Order form for traditional helmets with dynamic TVARVC-driven rules and AVC-linked field mappings.",
    highlights: [
      "Translated ECC form layout and field logic into S/4HANA Adobe/OTF output.",
      "Added TVARVC-driven configuration flexibility and analysed custom production table dependencies."
    ],
    tech: ["Adobe Forms", "TVARVC", "AVC", "PP"]
  },
  {
    title: "Consumer Business Demand Planning (Datasphere)",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Replaced legacy ECC consumer planning output with S/4HANA & SAP Datasphere-aligned planning functionality.",
    highlights: [
      "Enabled streamlined Demand Planning analysis and reporting in S/4HANA without legacy ECC planning bottlenecks.",
      "Delivered backend data provisioning and Fiori reporting support aligned with functional planning requirements."
    ],
    tech: ["S/4HANA", "SAP Datasphere", "Demand Planning", "Fiori"]
  },
  {
    title: "S/4HANA → Business Objects Material Doc Sync",
    module: "MPP / PP",
    type: "Interface",
    summary: "Daily batch synchronization capturing 101, 261, and select 201 material movements from S/4HANA into SAP Business Objects reporting.",
    highlights: [
      "Supports outbound inventory and sales history feeds required by Demand Planning and downstream analytics.",
      "Coordinated LIS/copy-management dependencies alongside Planning BOM reports."
    ],
    tech: ["Batch Interface", "Material Movements", "101 / 261 / 201", "Planning BOM"]
  },
  {
    title: "Consumer Sales / Product Buy Report",
    module: "OTC",
    type: "RAP / Fiori",
    summary: "Co-developed S/4HANA Consumer Sales reporting app delivering modern Product Buy analytics in Fiori.",
    highlights: [
      "Collaborated on backend S/4HANA data retrieval and UI5/Fiori refinements through FUT observation cycles.",
      "Addressed obsolete ECC AFS dependencies with modern S/4HANA planning/MRP API patterns."
    ],
    tech: ["OData V2", "SAPUI5", "S/4HANA Remediation", "Consumer Sales"]
  },
  {
    title: "Addresses – DataHub (IDoc & CPI)",
    module: "OTC",
    type: "Interface",
    summary: "Co-developed standard IDoc-to-CPI outbound address integration feeding external DataHub systems.",
    highlights: [
      "Achieved cleanly using standard SAP IDoc architecture rather than unnecessary custom extensions.",
      "Debugged outbound IDoc triggering and validated end-to-end CPI file placement."
    ],
    tech: ["Standard IDoc", "SAP CPI", "DataHub", "OTC"]
  },
  {
    title: "Dunning Notices — SmartForms to Adobe Forms",
    module: "RTR",
    type: "Form",
    summary: "Reverse-engineered 3 FBMP-configured ECC SmartForms (4 dunning levels) and consolidated them into 2 OOP-architected S/4HANA Adobe Forms.",
    highlights: [
      "Extracted logic embedded inside legacy SmartForm table/text code blocks (mixing SO10 texts and hardcoded strings).",
      "Consolidated 3 ECC forms (2 US + 1 bilingual Canada) into 2 S/4HANA Adobe/BRF+ forms using a clean Facade + Data Provider / Item Handler / Text Handler OOP design.",
      "Built BTE 1040 print/email routing: ADR6/ADRT lookup, clerk sender, 130-char multi-recipient handling, SO10 mail body, dynamic PDF attachment, and physical print fallback."
    ],
    tech: ["Adobe Forms", "OOP Facade Pattern", "BTE 1040", "FBMP", "SO10"]
  },
  {
    title: "Financial Plan Converter App",
    module: "RTR",
    type: "RAP / Fiori",
    summary: "First-ever pure-frontend Fiori app (zero custom backend) converting column-based templates into row-based data for standard app F1711.",
    highlights: [
      "Built purely in SAPUI5 with no custom backend dependency—fast, lightweight, and easy to maintain.",
      "Transforms column-oriented finance planning sheets into the exact row-based upload format accepted by standard SAP app F1711."
    ],
    tech: ["SAPUI5", "Pure Frontend", "Template Transform", "F1711", "BAS"]
  },
  {
    title: "MTO Purchasing Dashboard (TCode-as-a-Tile)",
    module: "PTP",
    type: "Interface",
    summary: "Central Make-to-Order PR-to-PO cockpit exposed as a Fiori TCode-as-a-Tile supporting both interactive monitoring and unattended batch runs.",
    highlights: [
      "Unified PR-to-PO engine calling BAPI_PO_CREATE1, BAPI_PO_CHANGE, and BAPI_REQUISITION_DELETE across US and Canada modes.",
      "Detects sy-batch automatically to suppress interactive popups during scheduled background conversions.",
      "Enhanced goods-receipt pricing via IF_EX_MB_DOCUMENT_BADI (Mvt 101 special-stock E), triggering async background updates without blocking material postings."
    ],
    tech: ["BAPI_PO_CREATE1", "IF_EX_MB_DOCUMENT_BADI", "TCode-as-a-Tile", "Background Jobs", "MM / PTP"]
  },
  {
    title: "Dynamic Inventory Check Proxy",
    module: "PTP",
    type: "Interface",
    summary: "Co-developed ABAP Proxy integration performing live vendor inventory checks during Purchase Order creation.",
    highlights: [
      "Integrated outbound/inbound proxy classes with the Make-to-Order purchasing flow.",
      "Validated real-time stock responses before committing PO creation."
    ],
    tech: ["ABAP Proxy", "S/4HANA Integration", "MM / PTP", "PO Creation"]
  },
  {
    title: "Production Cost Update to PO (PO–SO Scenario)",
    module: "PTP",
    type: "Enhancement",
    summary: "Co-developed enhancement synchronizing production cost updates back to linked Purchase Orders in intercompany PO–SO flows.",
    highlights: [
      "Supports accurate cost alignment between production execution and Make-to-Order procurement.",
      "Collaborated across functional teams to validate PO–SO pricing scenarios."
    ],
    tech: ["Enhancement", "PO–SO Intercompany", "MM / PP", "ABAP"]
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
    summary: "Resilient S/4HANA background batch report linking Reconditioning and Decal Sales Orders bidirectionally via BAPI_SALESORDER_CHANGE.",
    highlights: [
      "Parses Sales Order header long texts via READ_TEXT with PCRE regex to detect linked 8–10 digit order numbers bidirectionally.",
      "Updates the collective/reference field via BAPI_SALESORDER_CHANGE with overwrite protection, self-reference guards, and rolling date ranges under sy-batch.",
      "Includes 3-attempt lock-retry logic (2s backoff for V1 042 / MC 601), rollback safety, simulation mode, and structured SM37 job logs."
    ],
    tech: ["BAPI_SALESORDER_CHANGE", "READ_TEXT & Regex", "Lock-Retry Logic", "SM36 / SM37", "SD / OTC"]
  }
];

const state = {
  module: "All",
  type: "All",
  query: ""
};

let currentFiltered = [...SHOWCASE_ITEMS];
let currentModalIndex = -1;

const modules = ["All", "OTC", "MPP / PP", "EWM", "PTP", "RTR"];
const types = ["All", "RAP / Fiori", "Workflow", "Interface", "Enhancement", "Form", "RFUI"];

function createFilterPills(containerId, values, stateKey) {
  const container = document.getElementById(containerId);
  values.forEach((value) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill" + (state[stateKey] === value ? " active" : "");
    btn.dataset.value = value;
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

function syncClearButton() {
  const clearBtn = document.getElementById("clearFiltersBtn");
  const isFiltered = state.module !== "All" || state.type !== "All" || state.query.trim() !== "";
  clearBtn.hidden = !isFiltered;
}

function renderShowcase() {
  const grid = document.getElementById("showcaseGrid");
  const count = document.getElementById("showcaseCount");
  const q = state.query.trim().toLowerCase();

  currentFiltered = SHOWCASE_ITEMS.filter((item) => {
    const matchModule = state.module === "All" || item.module === state.module;
    const matchType = state.type === "All" || item.type === state.type;
    const haystack = [item.title, item.module, item.type, item.summary, ...item.highlights, ...item.tech]
      .join(" ")
      .toLowerCase();
    const matchQuery = !q || haystack.includes(q);
    return matchModule && matchType && matchQuery;
  });

  count.textContent = `${currentFiltered.length} ${currentFiltered.length === 1 ? "story" : "stories"}`;
  syncClearButton();
  grid.innerHTML = "";

  if (!currentFiltered.length) {
    const empty = document.createElement("div");
    empty.className = "fiori-card";
    empty.style.gridColumn = "1 / -1";
    empty.innerHTML = `<p class="summary-text">No stories match your current filter. Click <strong>Clear Filters</strong> or try another keyword.</p>`;
    grid.appendChild(empty);
    return;
  }

  currentFiltered.forEach((item, index) => {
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
      <div class="card-cta">
        <span>Read story</span>
        <span aria-hidden="true">→</span>
      </div>
    `;
    card.addEventListener("click", () => openModal(index));
    grid.appendChild(card);
  });
}

// Clear Filters
document.getElementById("clearFiltersBtn").addEventListener("click", () => {
  state.module = "All";
  state.type = "All";
  state.query = "";
  document.getElementById("searchInput").value = "";
  document.querySelectorAll("#moduleFilters .filter-pill").forEach((el) => {
    el.classList.toggle("active", el.dataset.value === "All");
  });
  document.querySelectorAll("#typeFilters .filter-pill").forEach((el) => {
    el.classList.toggle("active", el.dataset.value === "All");
  });
  renderShowcase();
});

// Detail Modal with Prev / Next deck navigation
const modal = document.getElementById("detailModal");
const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");
const modalPosition = document.getElementById("modalPosition");

function renderModalContent(index) {
  const item = currentFiltered[index];
  if (!item) return;
  currentModalIndex = index;

  document.getElementById("modalModule").textContent = item.module;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalType").textContent = item.type;
  document.getElementById("modalSummary").textContent = item.summary;

  const ul = document.getElementById("modalHighlights");
  ul.innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join("");

  const tech = document.getElementById("modalTech");
  tech.innerHTML = item.tech.map((t) => `<span class="skill-tag">${t}</span>`).join("");

  modalPosition.textContent = `${index + 1} / ${currentFiltered.length}`;
  modalPrev.disabled = currentFiltered.length <= 1;
  modalNext.disabled = currentFiltered.length <= 1;
}

function openModal(index) {
  renderModalContent(index);
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
  currentModalIndex = -1;
}

function stepModal(delta) {
  if (modal.hidden || !currentFiltered.length) return;
  const nextIndex = (currentModalIndex + delta + currentFiltered.length) % currentFiltered.length;
  renderModalContent(nextIndex);
}

modalPrev.addEventListener("click", () => stepModal(-1));
modalNext.addEventListener("click", () => stepModal(1));
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalDone").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") stepModal(-1);
  if (e.key === "ArrowRight") stepModal(1);
});

// Search
document.getElementById("searchInput").addEventListener("input", (e) => {
  state.query = e.target.value;
  renderShowcase();
});

// Fiori MessageToast helper
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("fioriToast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch (_) {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast(successMsg);
  }
}

document.getElementById("copyEmailBtn").addEventListener("click", () => {
  copyText("nithishvengatesan41@gmail.com", "Email copied to clipboard");
});

document.getElementById("copyLinkBtn").addEventListener("click", () => {
  copyText(window.location.href, "Resume link copied — ready to share");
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

// Back to Top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.hidden = window.scrollY < 420;
}, { passive: true });
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Initialize
createFilterPills("moduleFilters", modules, "module");
createFilterPills("typeFilters", types, "type");
renderShowcase();
