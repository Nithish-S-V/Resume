const SHOWCASE_ITEMS = [
  {
    title: "Demand Planning Consolidated Report",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Replaced a slow ECC batch job with RFC parallel processing so large MRP calculations run on the fly.",
    highlights: [
      "In ECC, the MRP BAPI took too long on big datasets, so they scheduled a batch job to dump results into a table.",
      "In S/4HANA, I used asynchronous RFC parallel processing (STARTING NEW TASK in parallel_generators, 50 records per task) so chunks run at the same time.",
      "Both BOM explosion (CS_BOM_EXPL_MAT_V2) and MRP reads (MD_STOCK_REQUIREMENTS_LIST_API) run in parallel and feed the Fiori report."
    ],
    tech: ["Parallel Processing", "CS_BOM_EXPL_MAT_V2", "MD_STOCK_REQUIREMENTS_LIST_API", "SAPUI5"]
  },
  {
    title: "Recon Priority Monitor",
    module: "OTC",
    type: "RAP / Fiori",
    summary: "Zero-frontend Fiori app: the entire Grid Table UI is driven by backend OData V4 CDS annotations.",
    highlights: [
      "Picked OData V4 specifically so the whole UI could be built from backend annotations without writing UI5 code.",
      "Tried multi-page UI navigation first — felt like coding a full standard app for a custom report, so I pulled it back to a clean single-page layout.",
      "Used SADL Virtual Elements for fields that don't sit directly in a table (like long texts coming from READ_TEXT) plus AMDP for heavy counts."
    ],
    tech: ["OData V4", "CDS Annotations", "Virtual Elements", "AMDP", "RAP Draft"]
  },
  {
    title: "Portal User Maintenance App",
    module: "OTC",
    type: "RAP / Fiori",
    summary: "A dedicated Fiori maintenance app replacing SM30 and custom TCodes for portal user tables.",
    highlights: [
      "Same job as SM30 — maintaining General, Customer, and Vendor portal users — just moved into a 3-tab Fiori app.",
      "Grid Table with column personalization (p13n Engine), multi-select, Excel export, and OData V2 $batch saves."
    ],
    tech: ["SAPUI5", "Grid Table", "p13n Engine", "OData V2", "Excel Export"]
  },
  {
    title: "Credit & Debit Memo Flexible Workflows",
    module: "OTC",
    type: "Workflow",
    summary: "Approval workflows for Credit & Debit Memo Requests using Custom Logic BAdIs and Responsibility Rules.",
    highlights: [
      "Biggest piece was Custom Logic BAdIs (value brackets and order reasons) deciding when approval triggers.",
      "Manage Responsibility Rules handles the dynamic agents (the modern equivalent of Classical Workflow agents), linked via Manage Responsibility Contexts so nobody has to maintain approvers manually.",
      "Learned the hard way: I once renamed an active rule in Manage Responsibility Rules and locked it completely — couldn't publish or delete it after that."
    ],
    tech: ["Flexible Workflow", "Custom Logic BAdI", "Responsibility Rules", "My Inbox (F2353)"]
  },
  {
    title: "Order Monitor App",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Monitors the full reconditioning flow, shows AVC model-level data, and merges all PDFs into one spool.",
    highlights: [
      "Built on a flat Unmanaged RAP Custom Entity so operators see the whole reconditioning process in one place.",
      "Pulls AVC model-level characteristics via VC_I_GET_CONFIGURATION with header-to-child fallback.",
      "Merges 3 Adobe Form PDFs (Summary, Detail, Production Order) into a single combined PDF using CL_RSPO_PDF_MERGE and ADS_CREATE_PDF_SPOOLJOB."
    ],
    tech: ["Unmanaged RAP CE", "CL_RSPO_PDF_MERGE", "AVC", "Adobe Forms"]
  },
  {
    title: "Pink Sheet App",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "One screen that fires Confirmation, Goods Issue, Goods Receipt, Delivery, email PDFs, and rolling comments.",
    highlights: [
      "Runs the whole chain from a single app: BAPI_PRODORDCONF_CREATE_TT, BAPI_GOODSMVT_CREATE (261/101), and BAPI_OUTB_DELIVERY_CREATE_SLS.",
      "Rolling comments are stored as Sales Order long text via READ_TEXT, SAVE_TEXT, and COMMIT_TEXT.",
      "Also sends generated Adobe Form PDFs as email attachments through CL_BCS."
    ],
    tech: ["BAPI_PRODORDCONF", "BAPI_GOODSMVT_CREATE", "SAVE_TEXT / READ_TEXT", "CL_BCS"]
  },
  {
    title: "Planning BOM",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Deletes old planning BOMs and creates fresh ones from new calculations — moved from ECC IDocs to S/4 BAPIs.",
    highlights: [
      "In ECC they used IDocs to create BOMs, which was a real headache to maintain. In S/4 I switched to direct CSAP_MAT_BOM_DELETE / CSAP_MAT_BOM_CREATE calls.",
      "While testing, I actually deleted an important BOM because that's what functional gave as test data — good lesson on verifying test data first."
    ],
    tech: ["CSAP_MAT_BOM_CREATE", "CSAP_MAT_BOM_DELETE", "IDoc → BAPI", "RAP"]
  },
  {
    title: "Parts Request & Parts Return",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "Shop-floor app for requesting (even in bulk) and returning parts — fixed a zero-return error in OPJB.",
    highlights: [
      "Floor users request parts in bulk (CO_XT_COMPONENT_ADD + EWM staging) or return unused stock (/SCWM/TO_CREATE).",
      "Calling the BAPI to drop a return quantity to zero threw a blocking error. Instead of hacking ABAP code, I fixed it by adjusting message control in OPJB."
    ],
    tech: ["CO_XT_COMPONENT_ADD", "/SCWM/TO_CREATE", "OPJB", "SAPUI5"]
  },
  {
    title: "Helmet Discrepancy Classical Workflow",
    module: "MPP / PP",
    type: "Workflow",
    summary: "Classical ABAP Workflow built for Count & Condition vs. Sales Order discrepancies — built and ready, not yet used.",
    highlights: [
      "Built the trigger and handling logic for individual helmet discrepancy cases.",
      "Transports are paired and ready whenever the team turns it on."
    ],
    tech: ["Classical Workflow", "OO-ABAP", "SE09 / SE10"]
  },
  {
    title: "EWM RF Packing & BarTender Labeling",
    module: "EWM",
    type: "RFUI",
    summary: "Standard EWM RF screen enhancement that grew a new twist every single week.",
    highlights: [
      "Week 1: simple custom Pack button — assign HUs (/SCWM/CL_WM_PACKING) and drop a BarTender label file in AL11.",
      "Week 2: now they want bulk packing too.",
      "Week 3: automate serial-number selection inside the RF loop screen.",
      "Week 4: one delivery came in with multiple line items and the old code used SELECT SINGLE — had to rewrite stock lookups with FOR ALL ENTRIES across /SCWM/AQUA and /SCWM/QUAN."
    ],
    tech: ["/SCWM/CL_WM_PACKING", "RFUI (16×20)", "AL11", "Serial Numbers"]
  },
  {
    title: "RF Group / Ungroup Production Orders",
    module: "MPP / PP",
    type: "RFUI",
    summary: "Shop-floor RF transaction for grouping and ungrouping production orders on the fly.",
    highlights: [
      "2-step RFUI screen plus a RAP Custom Entity layer.",
      "Updates order grouping fields via BAPI_PRODORD_CHANGE with proper commit/rollback."
    ],
    tech: ["RFUI", "RAP Custom Entity", "BAPI_PRODORD_CHANGE"]
  },
  {
    title: "RF Equipment Reconfiguration & Recon Move",
    module: "MPP / PP",
    type: "RFUI",
    summary: "Revamped RF transaction walking RFID → Equipment → Player BP and updating serial equipment data.",
    highlights: [
      "Traces the link across EQUI, IHPA, and BUT000 and checks for material mismatches against the configurable material.",
      "Updates Equipment Serial Data via BAPI_ITOB without touching the configurable material itself."
    ],
    tech: ["RFUI", "BAPI_ITOB", "EQUI / IHPA / BUT000"]
  },
  {
    title: "Production Order Form — Traditional Helmets",
    module: "MPP / PP",
    type: "Form",
    summary: "Traditional helmet Production Order form migrated to S/4HANA with TVARVC flags and AVC field mapping.",
    highlights: [
      "Built the layout and field mappings from ECC logic.",
      "Added TVARVC-based config switches and mapped out AVC-dependent fields."
    ],
    tech: ["Adobe Forms", "TVARVC", "AVC"]
  },
  {
    title: "Consumer Business Demand Planning (Datasphere)",
    module: "MPP / PP",
    type: "RAP / Fiori",
    summary: "S/4HANA replacement for legacy ECC consumer planning output.",
    highlights: [
      "Built the Fiori app side for the S/4HANA / Datasphere Demand Planning design.",
      "Got through UT and FUT cleanly in a couple of weeks."
    ],
    tech: ["S/4HANA", "SAP Datasphere", "Fiori"]
  },
  {
    title: "S/4HANA → Business Objects Material Doc Sync",
    module: "MPP / PP",
    type: "Interface",
    summary: "Daily batch job syncing 101, 261, and select 201 material movements to SAP Business Objects.",
    highlights: [
      "Covers outbound stock and sales history feeds used by Demand Planning.",
      "Tied into the Planning BOM table dependencies and tested alongside copy management."
    ],
    tech: ["Batch Report", "101 / 261 / 201", "LIS / Planning BOM"]
  },
  {
    title: "Consumer Sales / Product Buy Report",
    module: "OTC",
    type: "RAP / Fiori",
    summary: "Co-developed Consumer Sales / Product Buy report in S/4HANA.",
    highlights: [
      "Worked alongside a teammate on backend data logic and Fiori updates through FUT observation rounds.",
      "Swapped out obsolete ECC AFS table reads for S/4HANA MRP/planning APIs."
    ],
    tech: ["OData V2", "SAPUI5", "S/4HANA"]
  },
  {
    title: "Addresses – DataHub (IDoc & CPI)",
    module: "OTC",
    type: "Interface",
    summary: "Co-developed outbound address feed to DataHub using a standard IDoc and CPI.",
    highlights: [
      "Kept it standard instead of building a custom interface — debugged why the IDoc wasn't triggering and tested file placement with CPI."
    ],
    tech: ["Standard IDoc", "SAP CPI", "DataHub"]
  },
  {
    title: "Dunning Notices — SmartForms to Adobe Forms",
    module: "RTR",
    type: "Form",
    summary: "One of my favorite forms: analysed 3 FBMP SmartForms (4 levels) and merged them into 2 S/4HANA Adobe Forms.",
    highlights: [
      "In ECC, nothing lived in a clean routine — logic sat inside code blocks right above table/text nodes, mixing SO10 texts and hardcoded strings.",
      "Merged 3 forms into 2 Adobe Forms (US vs. bilingual Canada) by handling the A/B differences in interface initialization with a clean Facade OOP split.",
      "Hit a wall getting Dunning output to accept my custom form, so I copied a standard dunning form, matched its import interface signature, and wired BTE 1040 for PDF email + print fallback."
    ],
    tech: ["Adobe Forms", "FBMP", "BTE 1040", "SO10", "OOP Facade"]
  },
  {
    title: "Financial Plan Converter App",
    module: "RTR",
    type: "RAP / Fiori",
    summary: "My very first Fiori app — no backend at all. Just flips column data into row format for F1711.",
    highlights: [
      "Pure SAPUI5 utility with zero custom backend code.",
      "Takes column-based financial plan sheets and reshapes them into the row format standard app F1711 expects."
    ],
    tech: ["SAPUI5", "Pure Frontend", "F1711"]
  },
  {
    title: "MTO Purchasing Dashboard (TCode-as-a-Tile)",
    module: "PTP",
    type: "Interface",
    summary: "One of my favorites — not a Fiori app, a TCode-as-a-Tile running the whole MTO PR-to-PO flow.",
    highlights: [
      "Works both as an interactive dashboard and a background job (detects sy-batch to skip popups) converting PRs to POs via BAPI_PO_CREATE1 / BAPI_PO_CHANGE.",
      "Also triggers async Canadian PO price updates post-GR through IF_EX_MB_DOCUMENT_BADI (Mvt 101 special-stock E)."
    ],
    tech: ["TCode-as-a-Tile", "BAPI_PO_CREATE1", "IF_EX_MB_DOCUMENT_BADI", "sy-batch"]
  },
  {
    title: "Dynamic Inventory Check Proxy",
    module: "PTP",
    type: "Interface",
    summary: "Co-developed ABAP Proxy interface called during PO creation to check live vendor inventory.",
    highlights: [
      "Wired the proxy call into the Make-to-Order purchasing flow so buyers see live stock during PO creation."
    ],
    tech: ["ABAP Proxy", "PTP / MM", "PO Creation"]
  },
  {
    title: "Production Cost Update to PO (PO–SO Scenario)",
    module: "PTP",
    type: "Enhancement",
    summary: "Co-developed enhancement pushing production cost updates back to linked POs in PO–SO scenarios.",
    highlights: [
      "Built alongside a teammate for intercompany PO–SO cost updates; wrapped dev and moved into FUT."
    ],
    tech: ["Enhancement", "PO–SO", "MM / PP"]
  },
  {
    title: "OTC / Hybris Interfaces (Support)",
    module: "OTC",
    type: "Interface",
    summary: "Didn't build these from scratch — mostly jumped in to fix small errors and edge cases.",
    highlights: [
      "Picked up small bugs and testing fixes to help keep the OTC/Hybris flows moving."
    ],
    tech: ["OData V2", "RFC / BAPI", "Bug Fixes"]
  },
  {
    title: "Sales Order–to–Decal Order Enhancement",
    module: "OTC",
    type: "Enhancement",
    summary: "Batch job replacing the old ECC report that cross-updated the reference field between Recon SO and Decal SO.",
    highlights: [
      "Reads SO header long texts (READ_TEXT + regex) to find linked orders in both directions and updates the collective/reference field via BAPI_SALESORDER_CHANGE.",
      "Added rolling yesterday-to-today date logic under sy-batch, overwrite guards, and 3-attempt lock-retry (V1 042 / MC 601) with 2s backoff."
    ],
    tech: ["BAPI_SALESORDER_CHANGE", "READ_TEXT & Regex", "Lock-Retry", "SM36 / SM37"]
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
