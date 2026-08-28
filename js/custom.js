/* ============================================================
 * CUSTOM UI — Bootstrap 5.3.8 with Red Accent
 * File : js/custom.js
 * Fitur:
 *   - Color Mode (Dark / Light / Auto)  ← lihat ColorModes.txt
 *   - Sidebar toggle (docs & dashboard)
 *   - Back to top
 *   - Navbar shrink saat scroll
 *   - Copy code (dokumentasi)
 *   - Search filter sidebar (dokumentasi)
 *   - Password visibility toggle
 *   - Dropzone drag & drop
 *   - Counter animasi angka (stats)
 *   - AOS init
 *   - Gallery lightbox (data-gallery)
 *   - Toast helper global
 * ============================================================ */

(() => {
  "use strict";

  const html = document.documentElement;

  /* ----------------------------------------------------------
   * 1. COLOR MODE  (Dark / Light / Auto)
   *    Sumber: ColorModes.txt
   * ---------------------------------------------------------- */
  const themeSwitcher = window.matchMedia("(prefers-color-scheme: dark)");

  const getStoredTheme = () => localStorage.getItem("theme");
  const setStoredTheme = (theme) => localStorage.setItem("theme", theme);

  const getPreferredTheme = () => {
    const storedTheme = getStoredTheme();
    if (storedTheme) return storedTheme;
    return themeSwitcher.matches ? "dark" : "light";
  };

  const setTheme = (theme) => {
    const activeTheme =
      theme === "auto" ? (themeSwitcher.matches ? "dark" : "light") : theme;
    html.setAttribute("data-bs-theme", activeTheme);
  };

  const updateThemeIcon = (theme) => {
    const icon = document.querySelector(".theme-icon-active");
    if (!icon) return;
    icon.classList.remove("fa-sun", "fa-moon", "fa-circle-half-stroke");
    if (theme === "light") icon.classList.add("fa-sun");
    else if (theme === "dark") icon.classList.add("fa-moon");
    else icon.classList.add("fa-circle-half-stroke");
  };

  const showActiveTheme = (theme) => {
    document.querySelectorAll("[data-bs-theme-value]").forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    const activeBtn = document.querySelector(`[data-bs-theme-value="${theme}"]`);
    if (activeBtn) {
      activeBtn.classList.add("active");
      activeBtn.setAttribute("aria-pressed", "true");
    }
    updateThemeIcon(theme);
  };

  // Initial theme
  setTheme(getPreferredTheme());

  themeSwitcher.addEventListener("change", () => {
    const currentTheme = getStoredTheme();
    if (!currentTheme || currentTheme === "auto") {
      setTheme("auto");
      showActiveTheme("auto");
    }
  });

  window.addEventListener("DOMContentLoaded", () => {
    const theme = getStoredTheme() || "auto";
    showActiveTheme(theme);

    document.querySelectorAll("[data-bs-theme-value]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const theme = btn.getAttribute("data-bs-theme-value");
        setStoredTheme(theme);
        setTheme(theme);
        showActiveTheme(theme);
      });
    });
  });

  /* ----------------------------------------------------------
   * 2. SIDEBAR TOGGLE (docs & dashboard)
   * ---------------------------------------------------------- */
  const sidebar = document.querySelector(".sidebar");
  const layout = document.querySelector(".app-layout");
  const sidebarToggle = document.querySelectorAll("[data-sidebar-toggle]");

  const closeSidebar = () => {
    if (!layout) return;
    layout.classList.remove("sidebar-open");
    const backdrop = layout.querySelector(".sidebar-backdrop");
    if (backdrop) backdrop.classList.remove("show");
  };

  if (sidebarToggle.length && layout) {
    sidebarToggle.forEach((btn) => {
      btn.addEventListener("click", () => {
        const isDesktop = window.matchMedia("(min-width: 992px)").matches;
        if (isDesktop) {
          layout.classList.toggle("sidebar-collapsed");
        } else {
          layout.classList.toggle("sidebar-open");
          const backdrop = layout.querySelector(".sidebar-backdrop");
          if (backdrop) backdrop.classList.toggle("show");
        }
      });
    });

    // Backdrop click → close (mobile)
    const backdrop = layout.querySelector(".sidebar-backdrop");
    if (backdrop) backdrop.addEventListener("click", closeSidebar);

    // Close sidebar when navigating (mobile)
    if (sidebar) {
      sidebar.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          if (!window.matchMedia("(min-width: 992px)").matches) closeSidebar();
        });
      });
    }
  }

  /* ----------------------------------------------------------
   * 3. BACK TO TOP
   * ---------------------------------------------------------- */
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    const onScroll = () => {
      backToTop.classList.toggle("show", window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ----------------------------------------------------------
   * 4. NAVBAR SHRINK SAAT SCROLL
   * ---------------------------------------------------------- */
  const navbar = document.querySelector(".navbar-auto-hide");
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle("shadow-soft-sm", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------------------------------------
   * 5. COPY CODE (dokumentasi)
   * ---------------------------------------------------------- */
  document.querySelectorAll(".code-block").forEach((block) => {
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';
    btn.type = "button";
    block.appendChild(btn);

    btn.addEventListener("click", async () => {
      const code = block.querySelector("code").innerText;
      try {
        await navigator.clipboard.writeText(code);
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
        btn.style.background = "var(--cui-primary)";
        setTimeout(() => {
          btn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';
          btn.style.background = "";
        }, 1800);
      } catch (e) {
        // Fallback
        const ta = document.createElement("textarea");
        ta.value = code;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
        setTimeout(() => {
          btn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';
        }, 1800);
      }
    });
  });

  /* ----------------------------------------------------------
   * 6. SEARCH FILTER (sidebar dokumentasi)
   * ---------------------------------------------------------- */
  const searchInput = document.querySelector("[data-doc-search]");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      document.querySelectorAll(".sidebar-link").forEach((link) => {
        const matches =
          !q ||
          link.textContent.trim().toLowerCase().includes(q) ||
          link.dataset.keywords?.toLowerCase().includes(q);
        link.style.display = matches ? "" : "none";
        if (matches) link.classList.remove("d-none");
        else link.classList.add("d-none");
      });
    });
  }

  /* ----------------------------------------------------------
   * 7. PASSWORD VISIBILITY TOGGLE
   * ---------------------------------------------------------- */
  document.querySelectorAll("[data-password-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.querySelector(btn.dataset.passwordToggle);
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.classList.toggle("text-primary", show);
      btn.innerHTML = show
        ? '<i class="fa-solid fa-eye-slash"></i>'
        : '<i class="fa-solid fa-eye"></i>';
    });
  });

  /* ----------------------------------------------------------
   * 8. DROPZONE (drag & drop upload)
   * ---------------------------------------------------------- */
  document.querySelectorAll("[data-dropzone]").forEach((zone) => {
    const input = zone.querySelector('input[type="file"]');
    if (!input) return;

    zone.addEventListener("click", () => input.click());
    input.addEventListener("change", () => {
      if (input.files.length) {
        zone.querySelector("[data-dropzone-text]").textContent =
          input.files[0].name;
      }
    });
    ["dragenter", "dragover"].forEach((evt) =>
      zone.addEventListener(evt, (e) => {
        e.preventDefault();
        zone.classList.add("dragover");
      }),
    );
    ["dragleave", "drop"].forEach((evt) =>
      zone.addEventListener(evt, (e) => {
        e.preventDefault();
        zone.classList.remove("dragover");
      }),
    );
    zone.addEventListener("drop", (e) => {
      const files = e.dataTransfer.files;
      if (files.length) {
        input.files = files;
        zone.querySelector("[data-dropzone-text]").textContent = files[0].name;
      }
    });
  });

  /* ----------------------------------------------------------
   * 9. COUNTER ANIMASI ANGKA
   * ---------------------------------------------------------- */
  const counters = document.querySelectorAll("[data-counter]");
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseFloat(el.dataset.counter);
      const suffix = el.dataset.counterSuffix || "";
      const prefix = el.dataset.counterPrefix || "";
      const dur = 1600;
      const start = performance.now();

      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(target * eased).toLocaleString("id-ID");
        el.textContent = prefix + val + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach((el) => io.observe(el));
  }

  /* ----------------------------------------------------------
   * 10. AOS INIT
   * ---------------------------------------------------------- */
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
    });
  }

  /* ----------------------------------------------------------
   * 11. GALLERY GRID — pakai CSS columns (masonry CSS) di SCSS;
   *     tidak perlu JS. Item: .masonry-grid > .masonry-item.
   * ---------------------------------------------------------- */

  /* ----------------------------------------------------------
   * 12. TOAST HELPER GLOBAL
   * ---------------------------------------------------------- */
  window.cuiToast = (message, type = "success") => {
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className =
        "toast-container position-fixed top-0 end-0 p-3";
      document.body.appendChild(container);
    }
    const icons = {
      success: "fa-circle-check",
      danger: "fa-circle-exclamation",
      warning: "fa-triangle-exclamation",
      info: "fa-circle-info",
    };
    const el = document.createElement("div");
    el.className = `toast align-items-center text-bg-${type} border-0`;
    el.setAttribute("role", "alert");
    el.innerHTML = `
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2">
          <i class="fa-solid ${icons[type] || icons.success}"></i>
          ${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>`;
    container.appendChild(el);
    const toast = new bootstrap.Toast(el, { delay: 3500 });
    toast.show();
    el.addEventListener("hidden.bs.toast", () => el.remove());
  };

  /* ----------------------------------------------------------
   * 13. GALLERY LIGHTBOX (data-gallery)
   *     Modal dibuat otomatis jika belum ada di halaman — cukup
   *     tambahkan atribut pada elemen yang berisi <img>:
   *     <a href="#" data-gallery="Judul" data-caption="Ket.">…
   * ---------------------------------------------------------- */
  const getGalleryModal = () => {
    let modal = document.getElementById("galleryModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "modal fade";
    modal.id = "galleryModal";
    modal.tabIndex = -1;
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="galleryModalTitle">Dokumentasi</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
          </div>
          <div class="modal-body text-center">
            <img id="galleryModalImg" src="" alt="" class="img-fluid rounded-3 mb-3">
            <p id="galleryModalCaption" class="text-secondary small mb-0"></p>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    return modal;
  };

  document.querySelectorAll("[data-gallery]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const img = el.querySelector("img");
      const modal = getGalleryModal();
      document.getElementById("galleryModalTitle").textContent =
        el.dataset.gallery || "Dokumentasi";
      document.getElementById("galleryModalImg").src = img ? (img.currentSrc || img.src) : "";
      document.getElementById("galleryModalImg").alt = el.dataset.gallery || "";
      document.getElementById("galleryModalCaption").textContent =
        el.dataset.caption || "";
      bootstrap.Modal.getOrCreateInstance(modal).show();
    });
  });
})();
