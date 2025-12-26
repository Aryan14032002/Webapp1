/********************** LOGIN CHECK *********************/
const loggedInEmail = sessionStorage.getItem("userEmail");

if (!loggedInEmail) {
  window.location.href = "index.html";
}

/********************** LOADER *********************/
const loader = document.getElementById("loader");

function showLoader() {
  if (loader) loader.style.display = "flex";
}

function hideLoader() {
  if (loader) loader.style.display = "none";
}

/********************** DATE HEADER *********************/
document.getElementById("date").innerText = new Date().toDateString();

/********************** DOM ELEMENTS *********************/
const list = document.getElementById("list");
const searchInput = document.getElementById("search");
const dateFilter = document.getElementById("dateFilter");
const stageFilter = document.getElementById("stageFilter");

/********************** GLOBAL STATE *********************/
let allData = [];
let filteredData = [];

const PAGE_SIZE = 50;
let visibleCount = PAGE_SIZE;

/********************** DATE NORMALIZER *********************/
function normalizeDate(value) {
  if (!value) return null;
  const d = new Date(value);
  if (isNaN(d)) return null;
  d.setHours(0, 0, 0, 0);
  return d;
}

/********************** API FETCH *********************/
const API_URL =
  "https://script.google.com/macros/s/AKfycby-WI1EQH6UugYE4KJiNRp-2YX85pZiPDhQm6V5NGx2ol8rXlQrhU1pGh4REJq7yboajw/exec";

showLoader();
list.innerHTML = "<p>Loading data...</p>";

fetch(API_URL)
  .then(res => res.json())
  .then(data => {

    // 🔐 SM ONLY DATA
    allData = data.filter(
      l => String(l.email).toLowerCase().trim() === loggedInEmail.toLowerCase()
    );

    updateDropdownCounts();   // ✅ ADD THIS
    applyFilters();

    hideLoader();
  })
  .catch(err => {
    console.error(err);
    hideLoader();
    list.innerHTML = "<p>Failed to load data</p>";
  });

/********************** UPDATE DROPDOWN COUNTS *********************/
function updateDropdownCounts() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const allCount = allData.length;

  const todayCount = allData.filter(l => {
    const a = normalizeDate(l.appointmentDate);
    const n = normalizeDate(l.nextPlanDate);
    return (
      (a && a.getTime() === today.getTime()) ||
      (n && n.getTime() === today.getTime())
    );
  }).length;

  const pendingCount = allData.filter(l => {
    const n = normalizeDate(l.nextPlanDate);
    return (
      n &&
      n.getTime() < today.getTime() &&
      l.leadStatus !== "Lost" &&
      l.leadStatus !== "Completed"
    );
  }).length;

  // Update dropdown labels
  dateFilter.options[0].text = `All Work (${allCount})`;
  dateFilter.options[1].text = `Today (${todayCount})`;
  dateFilter.options[2].text = `Pending (${pendingCount})`;
}

/********************** FILTER LOGIC *********************/
function applyFilters() {
  visibleCount = PAGE_SIZE;

  const dateType = dateFilter.value;
  const stageType = stageFilter.value;
  const searchText = searchInput.value.toLowerCase();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  filteredData = allData.filter(l => {
    const a = normalizeDate(l.appointmentDate);
    const n = normalizeDate(l.nextPlanDate);

    // DATE FILTER
    if (dateType === "today") {
      if (
        !(
          (a && a.getTime() === today.getTime()) ||
          (n && n.getTime() === today.getTime())
        )
      ) return false;
    }

    if (dateType === "pending") {
      if (
        !(
          n &&
          n.getTime() < today.getTime() &&
          l.leadStatus !== "Lost" &&
          l.leadStatus !== "Completed"
        )
      ) return false;
    }

    // STAGE FILTER
    if (stageType && l.completedStage !== stageType) {
      return false;
    }

    // SEARCH FILTER
    if (
      searchText &&
      !(
        (l.name && l.name.toLowerCase().includes(searchText)) ||
        String(l.mobile || "").includes(searchText)
      )
    ) {
      return false;
    }

    return true;
  });

  render();
}

/********************** EVENT LISTENERS *********************/
dateFilter.addEventListener("change", applyFilters);
stageFilter.addEventListener("change", applyFilters);

searchInput.addEventListener("input", () => {
  visibleCount = PAGE_SIZE;
  applyFilters();
});

/********************** LOAD MORE *********************/
function loadMore() {
  visibleCount += PAGE_SIZE;
  render();
}

/********************** RENDER *********************/
function render() {
  list.innerHTML = "";

  if (!filteredData.length) {
    list.innerHTML = "<p>No records found</p>";
    return;
  }

  const slice = filteredData.slice(0, visibleCount);
  const frag = document.createDocumentFragment();

  slice.forEach(l => {
    const div = document.createElement("div");
    div.className = "lead-card";
    div.onclick = () => openDetails(l.id);

    div.innerHTML = `
      <div class="card-top">
        <div class="left">
          <div class="name">${l.name || "-"}</div>

          <div class="mobile">
            <a href="https://wa.me/91${l.mobile}"
               target="_blank"
               onclick="event.stopPropagation()">
              <img src="whatsapp icon.png" class="whatsapp-icon">
            </a>

            <a href="tel:${l.mobile}"
               class="call-link"
               onclick="event.stopPropagation()">
              📞 ${l.mobile || "-"}
            </a>
          </div>
        </div>

        <a href="${l.updateLink}"
           target="_blank"
           class="update-btn"
           onclick="event.stopPropagation()">
           Update Form
        </a>
      </div>

      <div class="divider"></div>

      <div class="card-bottom">
        <div class="location">📍${l.location || "-"}</div>
        <div class="stage-badge ${
          l.completedStage
            ? l.completedStage.toLowerCase().replace(/\s+/g, "-")
            : ""
        }">
          ${l.completedStage || "-"}
        </div>
      </div>
    `;
    frag.appendChild(div);
  });

  list.appendChild(frag);
  renderLoadMore();
}

/********************** LOAD MORE BUTTON *********************/
function renderLoadMore() {
  let btn = document.getElementById("loadMoreBtn");

  if (!btn) {
    btn = document.createElement("button");
    btn.id = "loadMoreBtn";
    btn.innerText = "Load More";
    btn.onclick = loadMore;
    list.after(btn);
  }

  btn.style.display =
    visibleCount < filteredData.length ? "block" : "none";
}

/********************** UI HELPERS *********************/
document.addEventListener("click", e => {
  if (e.target.classList.contains("location")) {
    e.target.classList.toggle("expanded");
  }
});

function openDetails(id) {
  window.location.href = `details.html?id=${id}`;
}
