
// ==========================================
// CompanyStory Dashboard
// Tarangini Packaging Private Limited
// ==========================================

// 1. COMPANY FINANCIAL DATA

const financialData = [
  { year: "16–17", revenue: 18.40, profit: -3.10 },
  { year: "17–18", revenue: 96.40, profit: 4.10 },
  { year: "18–19", revenue: 214.70, profit: 18.20 },
  { year: "19–20", revenue: 198.30, profit: -22.60 },
  { year: "20–21", revenue: null, profit: null },
  { year: "21–22", revenue: 412.90, profit: 29.80 },
  { year: "22–23", revenue: 638.00, profit: 54.00 },
  { year: "23–24", revenue: 8.91, profit: 0.77 },
  { year: "24–25", revenue: 1124.60, profit: 102.30 }
];

// 2. FILING RECORDS

const filings = [
  { id:"S1001", form:"Incorporation", date:"11 Jul 2016", fy:"—", detail:"Capital ₹1,00,000", status:"Recorded" },
  { id:"S1014", form:"Accounts", date:"28 Oct 2017", fy:"2016-17", detail:"Revenue ₹18.40 L · Profit -₹3.10 L · Original unit: rupees", status:"Filed" },
  { id:"S1015", form:"Annual return", date:"26 Nov 2017", fy:"2016-17", detail:"2 shareholders", status:"Recorded" },
  { id:"S1042", form:"Accounts", date:"30 Oct 2018", fy:"2017-18", detail:"Revenue ₹96.40 L · Profit ₹4.10 L · Original unit: lakhs", status:"Filed" },
  { id:"S1043", form:"Annual return", date:"29 Nov 2018", fy:"2017-18", detail:"2 shareholders", status:"Recorded" },
  { id:"S1077", form:"Share allotment", date:"15 Feb 2019", fy:"—", detail:"15000 shares · ₹45,00,000 raised", status:"Recorded" },
  { id:"S1081", form:"Accounts", date:"29 Oct 2019", fy:"2018-19", detail:"Revenue ₹2.15 Cr · Profit ₹18.20 L · Original unit: lakhs", status:"Filed" },
  { id:"S1102", form:"Loan registered", date:"20 Jan 2020", fy:"—", detail:"Sample Bank · ₹1,20,00,000", status:"Recorded" },
  { id:"S1129", form:"Accounts", date:"12 Jan 2021", fy:"2019-20", detail:"Revenue ₹1.98 Cr · Profit -₹22.60 L · Original unit: lakhs", status:"Filed" },
  { id:"S1130", form:"Director left", date:"02 Dec 2020", fy:"—", detail:"Arvind Rao", status:"Recorded" },
  { id:"S1131", form:"Director joined", date:"02 Dec 2020", fy:"—", detail:"Farah Khan", status:"Recorded" },
  { id:"S1166", form:"Accounts", date:"27 Oct 2022", fy:"2021-22", detail:"Revenue ₹4.03 Cr · Profit ₹31.50 L · Original unit: lakhs", status:"Filed" },
  { id:"S1171", form:"Accounts", date:"15 Dec 2022", fy:"2021-22", detail:"Revenue ₹4.13 Cr · Profit ₹29.80 L · Original unit: lakhs", status:"Revised" },
  { id:"S1190", form:"Loan repaid", date:"30 Jun 2019", fy:"—", detail:"Sample Bank · ₹1,20,00,000", status:"Recorded" },
  { id:"S1204", form:"Accounts", date:"29 Oct 2023", fy:"2022-23", detail:"Revenue ₹6.38 Cr · Profit ₹54.00 L · Original unit: crores", status:"Filed" },
  { id:"S1205", form:"Annual return", date:"28 Nov 2023", fy:"2022-23", detail:"5 shareholders", status:"Recorded" },
  { id:"S1239", form:"Accounts", date:"30 Oct 2024", fy:"2023-24", detail:"Revenue ₹8.91 L · Profit ₹0.77 L · Original unit: lakhs", status:"Filed" },
  { id:"S1266", form:"Accounts", date:"30 Oct 2025", fy:"2024-25", detail:"Revenue ₹11.25 Cr · Profit ₹1.02 Cr · Original unit: lakhs", status:"Filed" }
];

// 3. COMPANY TIMELINE

const timelineEvents = [
  {
    date:"11 Jul 2016",
    title:"Incorporation",
    description:"Initial capital ₹1,00,000. Directors: Meera Joshi, Arvind Rao.",
    icon:"✦"
  },
  {
    date:"15 Feb 2019",
    title:"Share allotment",
    description:"15000 shares allotted; ₹45,00,000 raised.",
    icon:"+"
  },
  {
    date:"30 Jun 2019",
    title:"Loan repaid",
    description:"Loan repaid with Sample Bank for ₹1,20,00,000.",
    icon:"↗"
  },
  {
    date:"20 Jan 2020",
    title:"Loan registered",
    description:"Loan registered with Sample Bank for ₹1,20,00,000.",
    icon:"₹"
  },
  {
    date:"02 Dec 2020",
    title:"Director left",
    description:"Arvind Rao left the board.",
    icon:"−"
  },
  {
    date:"02 Dec 2020",
    title:"Director joined",
    description:"Farah Khan joined the board.",
    icon:"+"
  }
];

// 4. DATA QUALITY ISSUES

const issues = [
  {
    type:"Review",
    title:"Loan repayment predates registration",
    description:"The repayment is dated 30 Jun 2019, before registration on 20 Jan 2020. Verify the original documents.",
    record:"S1190 / S1102"
  },
  {
    type:"Info",
    title:"No accounts record for FY 2020-21",
    description:"No accounts filing for this year appears in the supplied dataset. This does not prove that the company did not file.",
    record:"Financial-year coverage"
  },
  {
    type:"Info",
    title:"Financial figures use mixed units",
    description:"Accounts use rupees, lakhs and crores. All figures are converted into lakhs for comparison, while original units are retained in the filing register.",
    record:"Accounts filings"
  },
  {
    type:"Info",
    title:"Revised accounts for FY 2021-22",
    description:"S1171 is marked Revised and selected for the chart. The earlier filing remains available in the register.",
    record:"S1171"
  },
  {
    type:"Review",
    title:"Sharp revenue movement in FY 2017-18",
    description:"Revenue changed from ₹18.40 L in FY 2016-17 to ₹96.40 L in FY 2017-18, a change of 423.9%. Verify the original statements.",
    record:"2016-17 → 2017-18"
  },
  {
    type:"Review",
    title:"Sharp revenue movement in FY 2024-25",
    description:"Revenue changed from ₹8.91 L in FY 2023-24 to ₹1124.60 L in FY 2024-25, a change of 12521.8%. Verify the original statements.",
    record:"2023-24 → 2024-25"
  }
];

// 5. HELPER FUNCTIONS

const getElement = id => document.getElementById(id);

const formatLakhs = value =>
  "₹" + Number(value).toLocaleString("en-IN", {
    maximumFractionDigits: 2
  }) + " L";

const formatCrores = value =>
  "₹" + (value / 100).toFixed(2) + " Cr";

// 6. UPDATE DASHBOARD METRICS

function updateMetrics() {
  const latest = financialData[financialData.length - 1];

  getElement("latestRevenue").textContent =
    formatCrores(latest.revenue);

  getElement("latestProfit").textContent =
    formatCrores(latest.profit);

  getElement("yearsCount").textContent =
    financialData.filter(item => item.revenue !== null).length;

  getElement("recordsCount").textContent = filings.length;

  getElement("revenueFoot").textContent =
    "FY 2024-25 · reported";

  getElement("profitFoot").textContent =
    "FY 2024-25 · reported";

  getElement("issueFoot").textContent =
    issues.length + " data-quality flags identified";
}

// 7. FINANCIAL BAR CHART

function renderFinancialChart() {
  const chart = getElement("financialChart");
  const maxValue = 1200;

  chart.innerHTML = "";

  financialData.forEach(item => {
    const group = document.createElement("div");
    group.className = "bar-group";

    if (item.revenue === null) {
      group.innerHTML = `
        <span style="
          position:absolute;
          bottom:65px;
          font-size:10px;
          color:#999;
          white-space:nowrap;
        ">No data</span>
        <label>${item.year}</label>
      `;
    } else {
      const revenueHeight = Math.max(
        (item.revenue / maxValue) * 190, 2
      );

      const profitHeight = Math.max(
        (Math.abs(item.profit) / maxValue) * 190, 2
      );

      const revenueBar = document.createElement("div");
      revenueBar.className = "bar revenue";
      revenueBar.style.height = revenueHeight + "px";
      revenueBar.title =
        `Revenue: ${formatLakhs(item.revenue)}`;

      const profitBar = document.createElement("div");
      profitBar.className =
        "bar " + (item.profit < 0 ? "negative" : "profit");
      profitBar.style.height = profitHeight + "px";
      profitBar.title =
        `Profit: ${formatLakhs(item.profit)}`;

      const label = document.createElement("label");
      label.textContent = item.year;

      group.append(revenueBar, profitBar, label);
    }

    chart.appendChild(group);
  });
}

// 8. FINANCIAL INSIGHT

function renderFinancialInsight() {
  const latest = financialData[8];
  const previous = financialData[7];

  const change =
    ((latest.revenue - previous.revenue) /
      previous.revenue) * 100;

  getElement("financialInsight").textContent =
    `Latest reported revenue is ${formatCrores(latest.revenue)} ` +
    `and profit is ${formatCrores(latest.profit)} in FY 2024-25. ` +
    `Revenue changed up ${change.toFixed(1)}% compared with FY 2023-24. ` +
    `Revenue and profit use the same ₹ lakh scale. ` +
    `Missing financial years are displayed separately. ` +
    `Hover over the bars to see values.`;
}

// 9. RENDER TIMELINE

function renderTimeline() {
  const container = getElement("timelineList");
  container.innerHTML = "";

  timelineEvents.forEach(event => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    item.innerHTML = `
      <div class="timeline-dot">${event.icon}</div>
      <div class="timeline-date">${event.date}</div>
      <div class="timeline-title">${event.title}</div>
      <div class="timeline-desc">${event.description}</div>
    `;

    container.appendChild(item);
  });
}

// 10. RENDER QUALITY ISSUES

function renderIssues() {
  const container = getElement("issueList");
  container.innerHTML = "";

  getElement("issueCount").textContent =
    issues.length + " flags";

  issues.forEach(issue => {
    const item = document.createElement("article");
    item.className = "issue";

    const severityClass =
      issue.type === "Review" ? "review" : "info";

    item.innerHTML = `
      <div class="issue-top">
        <span class="severity ${severityClass}">
          ${issue.type}
        </span>
        <span class="issue-title">${issue.title}</span>
      </div>
      <p>${issue.description}</p>
      <small>Related record: ${issue.record}</small>
    `;

    container.appendChild(item);
  });
}

// 11. POPULATE FILING FILTER

function populateFilters() {
  const filter = getElement("formFilter");

  const types = [...new Set(
    filings.map(item => item.form)
  )];

  types.forEach(type => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    filter.appendChild(option);
  });
}

// 12. RENDER FILING TABLE

let showAll = false;
const initialRows = 10;

function renderFilings() {
  const body = getElement("filingsBody");
  const search = getElement("searchInput").value
    .trim().toLowerCase();

  const selectedForm = getElement("formFilter").value;

  const filtered = filings.filter(item => {
    const matchesSearch = [
      item.id,
      item.form,
      item.date,
      item.fy,
      item.detail,
      item.status
    ].join(" ").toLowerCase().includes(search);

    const matchesForm =
      selectedForm === "all" ||
      item.form === selectedForm;

    return matchesSearch && matchesForm;
  });

  const visible = showAll
    ? filtered
    : filtered.slice(0, initialRows);

  body.innerHTML = "";

  visible.forEach(item => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="filing-id">${item.id}</td>
      <td><span class="form-tag">${item.form}</span></td>
      <td>${item.date}</td>
      <td>${item.fy}</td>
      <td class="detail-cell">${item.detail}</td>
      <td><span class="row-status">${item.status}</span></td>
    `;

    body.appendChild(row);
  });

  getElement("tableCount").textContent =
    filtered.length + " matching";

  getElement("recordTotal").textContent =
    filings.length + " records";

  getElement("tableFooterText").textContent =
    `Showing ${visible.length} of ${filtered.length} matching records`;

  const button = getElement("showAllBtn");

  button.style.display =
    filtered.length > initialRows ? "inline-block" : "none";

  button.textContent = showAll
    ? "Show fewer ↑"
    : "Show all records ↓";
}

// 13. SEARCH AND FILTER EVENTS

getElement("searchInput").addEventListener(
  "input", () => {
    showAll = false;
    renderFilings();
  }
);

getElement("formFilter").addEventListener(
  "change", () => {
    showAll = false;
    renderFilings();
  }
);

getElement("showAllBtn").addEventListener(
  "click", () => {
    showAll = !showAll;
    renderFilings();
  }
);

// 14. MOBILE SIDEBAR

getElement("menuBtn").addEventListener("click", () => {
  getElement("sidebar").classList.toggle("open");
});

document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    getElement("sidebar").classList.remove("open");
  });
});

// 15. PRINT / SAVE AS PDF

getElement("printBtn").addEventListener("click", () => {
  window.print();
});

// 16. INITIALIZE DASHBOARD

function initializeDashboard() {
  updateMetrics();
  renderFinancialChart();
  renderFinancialInsight();
  renderTimeline();
  renderIssues();
  populateFilters();
  renderFilings();

  console.log("CompanyStory dashboard loaded successfully.");
}

document.addEventListener(
  "DOMContentLoaded",
  initializeDashboard
);
