// All 11 verified services & prices from Yeng Cutz's public Square page
const SERVICES = [
  { name: "Men's Premier Haircut", price: 50, mins: 60, durationLabel: "1 hr", cat: "haircuts" },
  { name: "Premier Electric Fade", price: 60, mins: 60, durationLabel: "1 hr", cat: "fades" },
  { name: "Premier Razor Fade", price: 65, mins: 60, durationLabel: "1 hr", cat: "fades" },
  { name: "Kid's Premier Haircut (ages 6-11)", price: 40, mins: 45, durationLabel: "45 min", cat: "haircuts" },
  { name: "Express Men's Haircut", price: 45, mins: 45, durationLabel: "45 min", cat: "haircuts" },
  { name: "Express Electric Fade", price: 50, mins: 45, durationLabel: "45 min", cat: "fades" },
  { name: "Buzz Cut", price: 35, mins: 30, durationLabel: "30 min", cat: "haircuts" },
  { name: "Beard Trim", price: 25, mins: 30, durationLabel: "30 min", cat: "beard" },
  { name: "Deluxe Beard Conditioning Shave", price: 35, mins: 45, durationLabel: "45 min", cat: "beard" },
  { name: "Razor Head Shave", price: 55, mins: 45, durationLabel: "45 min", cat: "beard" },
  { name: "The Clean Shave", price: 55, mins: 45, durationLabel: "45 min", cat: "beard" }
];

const CAT_LABELS = {
  haircuts: "Haircut",
  fades: "Fade",
  beard: "Beard & Shave"
};

const SQUARE_URL = "https://yeng-cutz.square.site/";

// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Render & Filter Services Grid
const servicesGrid = document.getElementById("servicesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderServices(cat) {
  if (!servicesGrid) return;
  const list = cat === "all" ? SERVICES : SERVICES.filter((s) => s.cat === cat);
  servicesGrid.innerHTML = list.map((s) => `
    <article class="service-card">
      <div>
        <div class="service-top">
          <span class="service-cat">${CAT_LABELS[s.cat]}</span>
          <span class="service-price">$${s.price}</span>
        </div>
        <h3>${s.name}</h3>
        <div class="service-duration">${s.durationLabel}</div>
      </div>
      <a href="${SQUARE_URL}" target="_blank" rel="noopener noreferrer" class="service-book-link">Book on Square &rarr;</a>
    </article>
  `).join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderServices(btn.dataset.cat);
  });
});
renderServices("all");

// Helper Tabs
const helperTabs = document.querySelectorAll(".helper-tab");
const helperPanels = document.querySelectorAll(".helper-panel");

function switchTab(tabName) {
  helperTabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
  helperPanels.forEach((p) => p.classList.toggle("active", p.id === `tab-${tabName}`));
}

helperTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchTab(tab.dataset.tab));
});

// Time & Price Calculator
const calcPrimary = document.getElementById("calcPrimary");
const calcAddon = document.getElementById("calcAddon");
const comboTotal = document.getElementById("comboTotal");
const comboTime = document.getElementById("comboTime");
const comboDesc = document.getElementById("comboDesc");
const sendComboBtn = document.getElementById("sendComboBtn");
const qMessage = document.getElementById("qMessage");

function formatMinutes(totalMins) {
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hrs > 0 && mins > 0) return `${hrs} hr ${mins} min`;
  if (hrs > 0) return `${hrs} hr`;
  return `${mins} min`;
}

if (calcPrimary) {
  calcPrimary.innerHTML = SERVICES.map((s) =>
    `<option value="${s.price}" data-time="${s.mins}" data-label="${s.name}">${s.name} ($${s.price}, ${s.durationLabel})</option>`
  ).join("");
}

function updateCombo() {
  if (!calcPrimary || !calcAddon || !comboTotal || !comboTime || !comboDesc) return;
  const p = calcPrimary.options[calcPrimary.selectedIndex];
  const a = calcAddon.options[calcAddon.selectedIndex];
  const price = Number(p.value) + Number(a.value);
  const mins = Number(p.dataset.time) + Number(a.dataset.time);
  const desc = Number(a.value) > 0 ? `${p.dataset.label} + ${a.dataset.label}` : p.dataset.label;

  comboTotal.textContent = `$${price}`;
  comboTime.textContent = formatMinutes(mins);
  comboDesc.textContent = desc;
}

if (calcPrimary && calcAddon) {
  calcPrimary.addEventListener("change", updateCombo);
  calcAddon.addEventListener("change", updateCombo);
  updateCombo();
}

if (sendComboBtn && qMessage) {
  sendComboBtn.addEventListener("click", () => {
    qMessage.value = `Interested in: ${comboDesc.textContent}\nEstimated total shown: ${comboTotal.textContent} (${comboTime.textContent})\nQuestion: `;
    switchTab("message");
    qMessage.focus();
  });
}

// Question Form -> Pre-filled Mailto Draft
const questionForm = document.getElementById("questionForm");
const formFeedback = document.getElementById("formFeedback");

if (questionForm && formFeedback) {
  questionForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("qName").value.trim();
    const day = document.getElementById("qDay").value;
    const msg = qMessage.value.trim();

    const subject = encodeURIComponent(`Question for Yeng Cutz from ${name}`);
    const body = [
      "Hi Yeng,",
      "",
      `Name: ${name}`,
      `Preferred Day: ${day}`,
      `Details: ${msg}`,
      "",
      "Thanks!"
    ].join("\n");

    formFeedback.textContent = "Opening your email draft to yengcutz@gmail.com. You can also text (252) 503-5523.";
    window.location.href = `mailto:yengcutz@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  });
}
