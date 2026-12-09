/* ==================== 1. PORTRAIT LOADER & SWAP ==================== */
const FALLBACK_PORTRAIT_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <rect width="400" height="400" fill="#d8d9dd"/>
    <ellipse cx="200" cy="148" rx="58" ry="70" fill="#f1c7a6"/>
    <path d="M132 145 C132 70, 268 70, 268 145 L278 265 L122 265 Z" fill="#1b1d22"/>
    <ellipse cx="200" cy="150" rx="52" ry="64" fill="#f3ccb0"/>
    <path d="M178 175 Q200 192 222 175" stroke="#b85d5d" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M95 400 L120 265 L280 265 L305 400 Z" fill="#242c3a"/>
    <path d="M165 265 L200 345 L235 265 Z" fill="#f8fafc"/>
    <circle cx="200" cy="285" r="5" fill="#d4af37"/>
  </svg>`);

const portraitCandidates = ["profile.png.jpg", "Picture1.jpg", "Picture1_3.jpg", "Picture1_2.jpg"];
const heroImg = document.getElementById("hero-profile-img");
const cvImg = document.getElementById("cv-profile-img");

function resolvePortrait(imgEl, idx = 0) {
  if (!imgEl) return;
  imgEl.onerror = () => {
    if (idx + 1 < portraitCandidates.length) {
      resolvePortrait(imgEl, idx + 1);
    } else {
      imgEl.onerror = null;
      imgEl.src = FALLBACK_PORTRAIT_SVG;
    }
  };
  imgEl.src = portraitCandidates[idx];
}

resolvePortrait(heroImg);
resolvePortrait(cvImg);

const photoUploadInput = document.getElementById("photo-upload-input");
if (photoUploadInput) {
  photoUploadInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      heroImg.src = reader.result;
      cvImg.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ==================== 2. MULTI-PAGE ROUTING & THEME ==================== */
const views = document.querySelectorAll(".view-section");
const navButtons = document.querySelectorAll("[data-route]");
const mobileDrawer = document.getElementById("mobile-drawer");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");

function navigateTo(route) {
  views.forEach((v) => v.classList.toggle("active", v.id === `view-${route}`));
  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.route === route);
  });
  mobileDrawer.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo(btn.dataset.route);
  });
});

mobileMenuBtn.addEventListener("click", () => {
  mobileDrawer.classList.toggle("hidden");
});

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.classList.toggle("light");
  themeIcon.textContent = isLight ? "🌙" : "☀️";
});

document.getElementById("print-cv-btn").addEventListener("click", () => {
  window.print();
});

/* ==================== 3. CONTACT FORM ==================== */
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("sender-name").value.trim();
  const feedback = document.getElementById("contact-feedback");
  feedback.textContent = `Thank you, ${name}! Your message has been queued for Jyra Dane J. Montiza (jyradanem@gmail.com).`;
  e.target.reset();
});