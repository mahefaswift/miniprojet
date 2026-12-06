document.addEventListener("DOMContentLoaded", () => {
  initDrawer();
  initScrollProgress();
  renderStack();
  renderProjects();
});

function initDrawer() {
  const menuBtn = document.getElementById("menuBtn");
  const drawer = document.getElementById("drawer");
  if (!menuBtn || !drawer) return;

  const setDrawerState = (open) => {
    drawer.classList.toggle("open", open);
    menuBtn.classList.toggle("active", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    drawer.setAttribute("aria-hidden", String(!open));
  };

  menuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    setDrawerState(!drawer.classList.contains("open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawerState(false));
  });

  document.addEventListener("click", (event) => {
    if (
      drawer.classList.contains("open") &&
      !drawer.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      setDrawerState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("open")) {
      setDrawerState(false);
    }
  });
}

function initScrollProgress() {
  const scrollThumb = document.getElementById("scrollThumb");
  if (!scrollThumb) return;

  const updateScroll = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    scrollThumb.style.height = `${Math.min(100, Math.max(0, progress))}%`;
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });
  updateScroll();
}

function renderStack() {
  const container = document.getElementById("stackContainer");
  if (!container || typeof STACK === "undefined") return;

  container.classList.add("stack-grid");
  container.replaceChildren();

  STACK.forEach((group) => {
    const groupEl = document.createElement("div");
    groupEl.className = "stack-group";

    const catEl = document.createElement("h3");
    catEl.className = "stack-category";
    catEl.textContent = group.category;

    const itemsEl = document.createElement("div");
    itemsEl.className = "stack-items";

    group.items.forEach((item) => {
      const badge = document.createElement("span");
      badge.className = "stack-badge";
      badge.textContent = item;
      itemsEl.appendChild(badge);
    });

    groupEl.append(catEl, itemsEl);
    container.appendChild(groupEl);
  });
}

function renderProjects() {
  const list = document.getElementById("projectsList");
  const preview = document.getElementById("projectPreview");
  const previewImg = document.getElementById("previewImg");
  if (!list || typeof PROJECTS === "undefined") return;

  list.replaceChildren();
  let previewTimer = null;

  const stopPreviewCycle = () => {
    if (previewTimer) {
      clearInterval(previewTimer);
      previewTimer = null;
    }
  };

  const showPreview = (project) => {
    if (!preview || !previewImg) return;
    stopPreviewCycle();

    const slides = Array.isArray(project.images) && project.images.length > 0
      ? project.images
      : [project.image].filter(Boolean);

    if (slides.length === 0) return;

    let slideIndex = 0;
    previewImg.src = encodeURI(slides[slideIndex]);
    previewImg.alt = `Aperçu de ${project.title}`;
    preview.classList.add("visible");

    if (slides.length > 1) {
      previewTimer = setInterval(() => {
        slideIndex = (slideIndex + 1) % slides.length;
        previewImg.src = encodeURI(slides[slideIndex]);
      }, 2000);
    }
  };

  const hidePreview = () => {
    stopPreviewCycle();
    if (preview) {
      preview.classList.remove("visible");
    }
  };

  PROJECTS.forEach((project) => {
    const row = document.createElement("a");
    row.className = "project-row";
    row.href = project.github || "#projects";
    if (project.github) {
      row.target = "_blank";
      row.rel = "noopener noreferrer";
    }

    const num = document.createElement("span");
    num.className = "project-number";
    num.textContent = project.number;

    const info = document.createElement("div");
    info.className = "project-info";

    const header = document.createElement("div");
    header.className = "project-header";

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title;

    const year = document.createElement("span");
    year.className = "project-year";
    year.textContent = project.year;

    header.append(title, year);

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.description;

    const techList = document.createElement("div");
    techList.className = "project-tech";
    (project.tech || []).forEach((techName) => {
      const tag = document.createElement("span");
      tag.className = "project-tech-tag";
      tag.textContent = techName;
      techList.appendChild(tag);
    });

    info.append(header, desc, techList);
    row.append(num, info);

    row.addEventListener("mouseenter", () => showPreview(project));
    row.addEventListener("focus", () => showPreview(project));
    row.addEventListener("mouseleave", hidePreview);
    row.addEventListener("blur", hidePreview);

    list.appendChild(row);
  });
}
