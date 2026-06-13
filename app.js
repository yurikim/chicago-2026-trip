// Rendering logic for the Chicago 2026 itinerary microsite

const itineraryView = document.getElementById("itinerary-view");
const allOptionsView = document.getElementById("all-options-view");
const daySelect = document.getElementById("day-select");
const dayWrap = document.getElementById("day-select-wrap");
const expandToggle = document.getElementById("expand-toggle");
const tabBtns = document.querySelectorAll(".tab-btn");

let currentView = "itinerary";

// ---------- Helpers ----------

function el(tag, opts = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(opts)) {
    if (key === "class") node.className = val;
    else if (key === "text") node.textContent = val;
    else if (key === "html") node.innerHTML = val;
    else node.setAttribute(key, val);
  }
  for (const child of children) {
    if (child) node.appendChild(child);
  }
  return node;
}

function buildMenuToggle(place) {
  if (!place.menu) return null;

  const details = el("details", { class: "menu-toggle" });
  details.appendChild(el("summary", { text: "Menu" }));

  const body = el("div", { class: "menu-body" });
  for (const section of place.menu.sections) {
    const sectionEl = el("div", { class: "menu-section" });
    if (section.heading) {
      sectionEl.appendChild(el("h4", { text: section.heading }));
    }
    const ul = el("ul");
    for (const item of section.items) {
      const li = el("li");
      li.appendChild(el("span", { text: item.item }));
      if (item.price) {
        li.appendChild(el("span", { class: "price", text: item.price }));
      }
      ul.appendChild(li);
    }
    sectionEl.appendChild(ul);
    body.appendChild(sectionEl);
  }
  details.appendChild(body);
  return details;
}

function buildStrategyBox(place) {
  if (!place.strategy) return null;
  const box = el("div", { class: "strategy-box" });
  box.appendChild(el("h4", { text: place.strategy.title }));
  const ol = el("ol");
  for (const point of place.strategy.points) {
    ol.appendChild(el("li", { text: point }));
  }
  box.appendChild(ol);
  return box;
}

function buildPlaceCard(placeId) {
  const place = PLACES[placeId];
  if (!place) return el("div", { text: `Unknown place: ${placeId}` });

  const card = el("details", { class: "place-card" });
  const summary = el("summary");
  summary.appendChild(el("span", { class: "place-name", text: place.name }));
  card.appendChild(summary);

  const body = el("div", { class: "place-body" });
  body.appendChild(el("p", { text: place.description }));

  if (place.info) {
    const ul = el("ul", { class: "place-info" });
    for (const line of place.info) {
      ul.appendChild(el("li", { text: line }));
    }
    body.appendChild(ul);
  }

  if (place.note) {
    body.appendChild(el("p", { class: "place-note", text: place.note }));
  }

  body.appendChild(el("a", {
    class: "place-link",
    href: place.url,
    target: "_blank",
    rel: "noopener",
    text: "Visit website →"
  }));

  const menuToggle = buildMenuToggle(place);
  if (menuToggle) body.appendChild(menuToggle);

  const strategyBox = buildStrategyBox(place);
  if (strategyBox) body.appendChild(strategyBox);

  card.appendChild(body);
  return card;
}

// ---------- Itinerary view ----------

function renderItineraryDay(dayId) {
  itineraryView.innerHTML = "";
  const day = ITINERARY.find((d) => d.id === dayId);
  if (!day) return;

  itineraryView.appendChild(
    el("h2", { class: "day-heading", text: `${day.day}, ${day.date}` })
  );

  for (const slot of day.slots) {
    const slotEl = el("div", { class: "slot" });
    slotEl.appendChild(el("span", { class: "slot-time", text: slot.time }));

    if (slot.type === "fixed") {
      slotEl.appendChild(buildPlaceCard(slot.placeId));
      if (slot.note) {
        slotEl.appendChild(el("p", { class: "slot-note", text: slot.note }));
      }
    } else if (slot.type === "fixed-note") {
      slotEl.appendChild(el("div", { class: "fixed-note", text: slot.text }));
    } else if (slot.type === "choice") {
      const labelLine = el("p", { class: "slot-label" });
      labelLine.appendChild(document.createTextNode(slot.label + " "));
      labelLine.appendChild(
        el("span", { class: "option-count", text: `(${slot.optionIds.length} option${slot.optionIds.length > 1 ? "s" : ""})` })
      );
      slotEl.appendChild(labelLine);
      if (slot.note) {
        slotEl.appendChild(el("p", { class: "slot-note", text: slot.note }));
      }
      for (const placeId of slot.optionIds) {
        slotEl.appendChild(buildPlaceCard(placeId));
      }
    }

    itineraryView.appendChild(slotEl);
  }
}

// ---------- All Options view ----------

function renderAllOptions() {
  allOptionsView.innerHTML = "";
  for (const group of OPTION_GROUPS) {
    allOptionsView.appendChild(el("h2", { class: "group-heading", text: group.title }));
    for (const placeId of group.placeIds) {
      allOptionsView.appendChild(buildPlaceCard(placeId));
    }
  }
}

// ---------- View switching ----------

function setView(view) {
  currentView = view;
  tabBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.view === view));
  itineraryView.hidden = view !== "itinerary";
  allOptionsView.hidden = view !== "all-options";
  dayWrap.hidden = view !== "itinerary";
  expandToggle.textContent = "Expand all";
}

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => setView(btn.dataset.view));
});

// ---------- Day selector ----------

for (const day of ITINERARY) {
  daySelect.appendChild(el("option", { value: day.id, text: `${day.day} ${day.date}` }));
}

daySelect.addEventListener("change", () => {
  renderItineraryDay(daySelect.value);
  expandToggle.textContent = "Expand all";
});

// ---------- Expand / collapse all ----------

expandToggle.addEventListener("click", () => {
  const container = currentView === "itinerary" ? itineraryView : allOptionsView;
  const detailsEls = container.querySelectorAll("details");
  const shouldExpand = expandToggle.textContent === "Expand all";
  detailsEls.forEach((d) => { d.open = shouldExpand; });
  expandToggle.textContent = shouldExpand ? "Collapse all" : "Expand all";
});

// ---------- Init ----------

renderItineraryDay(ITINERARY[0].id);
renderAllOptions();
setView("itinerary");
