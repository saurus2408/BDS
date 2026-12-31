/**
 * Logic điều khiển Trang thông tin dự án Gamuda Central Park (Vanilla JS)
 */
(function () {
  "use strict";

  const data = window.LEARNING_DATA;
  if (!data) return;

  const state = {
    activeCategoryId: data.categories[0]?.id || "",
    searchQuery: ""
  };

  const els = {
    siteTitle: document.getElementById("site-title"),
    siteSubtitle: document.getElementById("site-subtitle"),
    desktopCatList: document.getElementById("desktop-category-list"),
    mobileCatList: document.getElementById("mobile-category-list"),
    activeCatTitle: document.getElementById("active-category-title"),
    activeCatDesc: document.getElementById("active-category-desc"),
    categoryHero: document.getElementById("category-hero"),
    lessonsContainer: document.getElementById("lessons-container"),
    searchInput: document.getElementById("search-input"),
    clearSearchBtn: document.getElementById("clear-search-btn"),
    searchStatus: document.getElementById("search-status"),
    searchStatusText: document.getElementById("search-status-text"),
    resetSearchBtn: document.getElementById("reset-search-btn"),
    categoryPager: document.getElementById("category-pager"),
    prevCatBtn: document.getElementById("prev-category-btn"),
    prevCatName: document.getElementById("prev-category-name"),
    nextCatBtn: document.getElementById("next-category-btn"),
    nextCatName: document.getElementById("next-category-name"),
    backToTopBtn: document.getElementById("back-to-top-btn"),
    imageModal: document.getElementById("image-modal"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalImg: document.getElementById("modal-img"),
    modalCaption: document.getElementById("modal-caption")
  };

  const ICONS = {
    building:
      '<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>',
    map:
      '<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
    layout:
      '<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
    sparkles:
      '<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
    clipboard:
      '<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/></svg>',
    clock:
      '<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    globe:
      '<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  };

  function getCategoryById(id) {
    return data.categories.find((c) => c.id === id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInline(text) {
    let safe = escapeHtml(text);
    safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
    return safe;
  }

  function renderHeader() {
    els.siteTitle.textContent = data.siteTitle;
    els.siteSubtitle.textContent = data.siteSubtitle;
  }

  function renderCategoryButtons() {
    els.desktopCatList.innerHTML = data.categories
      .map((cat) => {
        const isActive = !state.searchQuery && cat.id === state.activeCategoryId;
        return `
          <button
            type="button"
            class="cat-btn ${isActive ? "active" : ""}"
            data-category-id="${cat.id}"
            role="tab"
            aria-selected="${isActive}"
          >
            <span class="cat-btn-left">
              ${ICONS[cat.icon] || ""}
              <span>${escapeHtml(cat.name)}</span>
            </span>
          </button>
        `;
      })
      .join("");

    els.mobileCatList.innerHTML = data.categories
      .map((cat) => {
        const isActive = !state.searchQuery && cat.id === state.activeCategoryId;
        return `
          <button
            type="button"
            class="cat-pill ${isActive ? "active" : ""}"
            data-category-id="${cat.id}"
          >
            <span>${escapeHtml(cat.shortName || cat.name)}</span>
          </button>
        `;
      })
      .join("");

    document.querySelectorAll("[data-category-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectCategory(btn.getAttribute("data-category-id"));
      });
    });

    const activePill = els.mobileCatList.querySelector(".cat-pill.active");
    if (activePill) {
      activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function selectCategory(categoryId) {
    state.activeCategoryId = categoryId;
    state.searchQuery = "";
    els.searchInput.value = "";
    els.clearSearchBtn.hidden = true;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function itemMatchesQuery(item, q) {
    const query = q.toLowerCase();
    if (item.title.toLowerCase().includes(query)) return true;
    if (item.summary.toLowerCase().includes(query)) return true;
    return item.sections.some((sec) => {
      if (sec.heading && sec.heading.toLowerCase().includes(query)) return true;
      if (sec.paragraphs && sec.paragraphs.some((p) => p.toLowerCase().includes(query))) return true;
      if (sec.bullets && sec.bullets.some((b) => b.toLowerCase().includes(query))) return true;
      if (sec.table && sec.table.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(query)))) return true;
      return false;
    });
  }

  function renderSection(sec) {
    let html = `<div class="lesson-section">`;
    if (sec.heading) {
      html += `<h4>${escapeHtml(sec.heading)}</h4>`;
    }
    if (sec.paragraphs) {
      sec.paragraphs.forEach((p) => {
        html += `<p>${formatInline(p)}</p>`;
      });
    }
    if (sec.bullets) {
      html += `<ul>${sec.bullets.map((b) => `<li>${formatInline(b)}</li>`).join("")}</ul>`;
    }
    if (sec.table) {
      html += `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${sec.table.rows
                .map((row) => `<tr>${row.map((cell) => `<td>${formatInline(cell)}</td>`).join("")}</tr>`)
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }
    html += `</div>`;
    return html;
  }

  function renderItems() {
    const query = state.searchQuery.trim();
    const isSearching = query.length > 0;

    let itemsToShow = [];
    if (isSearching) {
      itemsToShow = data.lessons.filter((l) => itemMatchesQuery(l, query));
      els.categoryHero.hidden = true;
      els.categoryPager.hidden = true;
      els.searchStatus.hidden = false;
      els.searchStatusText.textContent = `Tìm thấy ${itemsToShow.length} mục phù hợp với "${query}"`;
    } else {
      const activeCat = getCategoryById(state.activeCategoryId);
      itemsToShow = data.lessons.filter((l) => l.categoryId === state.activeCategoryId);
      els.categoryHero.hidden = false;
      els.categoryPager.hidden = false;
      els.searchStatus.hidden = true;

      if (activeCat) {
        els.activeCatTitle.textContent = activeCat.name;
        els.activeCatDesc.textContent = activeCat.description;
      }
      renderCategoryPager();
    }

    if (itemsToShow.length === 0) {
      els.lessonsContainer.innerHTML = `
        <div class="empty-state">
          <p>Không tìm thấy thông tin phù hợp với từ khóa của bạn.</p>
          <button type="button" class="btn-outline" id="empty-reset-btn">Quay lại danh mục</button>
        </div>
      `;
      document.getElementById("empty-reset-btn")?.addEventListener("click", () => {
        selectCategory(state.activeCategoryId);
      });
      return;
    }

    els.lessonsContainer.innerHTML = itemsToShow
      .map((item) => {
        const cat = getCategoryById(item.categoryId);

        const galleryHtml =
          item.images && item.images.length
            ? `
          <div class="lesson-gallery">
            ${item.images
              .map(
                (img) => `
              <figure class="gallery-item" data-modal-src="${escapeHtml(img.src)}" data-modal-caption="${escapeHtml(img.caption)}">
                <div class="gallery-img-wrap">
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" />
                  <span class="zoom-hint">Xem lớn</span>
                </div>
                <figcaption>${escapeHtml(img.caption)}</figcaption>
              </figure>
            `
              )
              .join("")}
          </div>
        `
            : "";

        const tour360Html = item.tour360
          ? `
          <div class="tour360-wrap">
            <div class="tour360-frame-box">
              <iframe
                src="${escapeHtml(item.tour360.embedUrl)}"
                title="${escapeHtml(item.title)}"
                allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
                allowfullscreen
                frameborder="0"
                scrolling="no"
              ></iframe>
            </div>
            <div class="tour360-actions">
              <a
                href="${escapeHtml(item.tour360.directUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary-link"
              >
                Mở xem 360° toàn màn hình &rarr;
              </a>
            </div>
          </div>
        `
          : "";

        return `
          <article class="lesson-card" id="item-${item.id}">
            <div class="lesson-header-static">
              ${isSearching && cat ? `<span class="lesson-category-tag">${escapeHtml(cat.name)}</span>` : ""}
              <h3 class="lesson-title">${escapeHtml(item.title)}</h3>
              <p class="lesson-summary">${escapeHtml(item.summary)}</p>
            </div>

            <div class="lesson-body">
              ${tour360Html}
              ${galleryHtml}
              ${item.sections.map(renderSection).join("")}
            </div>
          </article>
        `;
      })
      .join("");

    els.lessonsContainer.querySelectorAll(".gallery-item").forEach((fig) => {
      fig.addEventListener("click", () => {
        openModal(fig.getAttribute("data-modal-src"), fig.getAttribute("data-modal-caption"));
      });
    });
  }

  function renderCategoryPager() {
    const idx = data.categories.findIndex((c) => c.id === state.activeCategoryId);
    const total = data.categories.length;
    if (idx === -1 || total < 2) {
      els.categoryPager.hidden = true;
      return;
    }
    const prevCat = data.categories[(idx - 1 + total) % total];
    const nextCat = data.categories[(idx + 1) % total];

    els.prevCatName.textContent = prevCat.name;
    els.prevCatBtn.onclick = () => selectCategory(prevCat.id);

    els.nextCatName.textContent = nextCat.name;
    els.nextCatBtn.onclick = () => selectCategory(nextCat.id);
  }

  function openModal(src, caption) {
    els.modalImg.src = src;
    els.modalImg.alt = caption || "";
    els.modalCaption.textContent = caption || "";
    els.imageModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    els.imageModal.hidden = true;
    els.modalImg.src = "";
    document.body.style.overflow = "";
  }

  function renderAll() {
    renderCategoryButtons();
    renderItems();
  }

  function initEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      els.clearSearchBtn.hidden = state.searchQuery.length === 0;
      renderAll();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      selectCategory(state.activeCategoryId);
    });

    els.resetSearchBtn.addEventListener("click", () => {
      selectCategory(state.activeCategoryId);
    });

    window.addEventListener("scroll", () => {
      els.backToTopBtn.hidden = window.scrollY < 320;
    });

    els.backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    els.modalBackdrop.addEventListener("click", closeModal);
    els.modalCloseBtn.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.imageModal.hidden) {
        closeModal();
      }
    });
  }

  renderHeader();
  initEvents();
  renderAll();
})();
