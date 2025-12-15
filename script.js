

(function () {

  const htmlEl = document.documentElement;
  const body = document.body;
  const toggleThemeBtn = document.getElementById("toggle-theme");
  const progressBar = document.querySelector("#reading-progress span");
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.querySelector(".modal-close");
  const caseButtons = document.querySelectorAll(".case-btn");
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("nav-list");
  const resourceSearch = document.getElementById("resource-search");
  const resourceList = document.getElementById("resource-list");

  function getPreferredTheme() {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    )
      return "dark";
    return "light";
  }
  function applyTheme(t) {
    body.setAttribute("data-theme", t === "dark" ? "dark" : "light");
    toggleThemeBtn.setAttribute("aria-pressed", t === "dark");
    toggleThemeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  }
  let theme = getPreferredTheme();
  applyTheme(theme);

  toggleThemeBtn.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", theme);
    applyTheme(theme);
  });

  function updateProgress() {
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.scrollY;
    const pct =
      docHeight > 0
        ? Math.min(100, Math.round((scrolled / docHeight) * 100))
        : 0;
    progressBar.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();


  function openModal(title, content) {
    modalTitle.textContent = title;
    modalBody.textContent = content;
    modal.setAttribute("aria-hidden", "false");
    modal.style.display = "flex";
   
    modalClose.focus();
  }
  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
    modal.style.display = "none";
  }
  caseButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.getAttribute("data-title") || "Szczegóły";
      const content = btn.getAttribute("data-content") || "";
      openModal(title, content);
    });
  });
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (ev) => {
    if (ev.target === modal) closeModal();
  });
  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && modal.getAttribute("aria-hidden") === "false")
      closeModal();
  });

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navList.classList.toggle("show");
  });

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href === "#" || href === "") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        
        if (navList.classList.contains("show")) {
          navList.classList.remove("show");
          navToggle.setAttribute("aria-expanded", "false");
        }
      }
    });
  });

  
  if (resourceSearch) {
    resourceSearch.addEventListener("input", () => {
      const q = resourceSearch.value.trim().toLowerCase();
      const items = resourceList.querySelectorAll("li");
      items.forEach((li) => {
        const tags = (li.getAttribute("data-tags") || "").toLowerCase();
        const text = (li.textContent || "").toLowerCase();
        const matches = q === "" || tags.includes(q) || text.includes(q);
        li.style.display = matches ? "" : "none";
      });
    });
  }

  
})();
