(() => {
  "use strict";

  /* =========================================================
     Project Details Data (이력서 기반 프로젝트 정보)
     프로젝트 기간, 팀 구성, 트러블슈팅 내용을 추가하고 싶다면
     아래 객체의 항목을 자유롭게 확장해 주세요.
     ========================================================= */
  const PROJECTS = {
    "reading-log": {
      category: "React 프로젝트",
      title: "독서 기록장",
      meta: ["React", "도서 등록", "제목 검색"],
      summary:
        "React로 읽은 책을 등록하고 제목으로 검색하는 화면을 만든 프로젝트입니다.",
      features: [
        "읽은 책 정보를 입력해 목록에 등록하는 화면 구현",
        "등록된 책 목록을 화면에 정리해 보여주는 UI 구성",
        "입력한 검색어를 기준으로 책 제목을 찾아 필터링하는 검색 기능 구현",
      ],
      pointUi:
        "책 등록 영역과 제목 검색 영역, 도서 목록 영역을 명확히 분리해 사용자가 직관적으로 기록하고 찾을 수 있도록 구성했습니다.",
      pointData:
        "React 상태를 활용해 새로 등록한 책이 목록에 바로 반영되고, 검색어 입력에 따라 조건에 맞는 책만 화면에 표시되도록 구현했습니다.",
      tags: ["React", "JavaScript", "HTML5", "CSS3"],
    },
    "local-weather": {
      category: "JavaScript 프로젝트",
      title: "동네 날씨",
      meta: ["JavaScript", "날씨 정보 조회", "지역별 기온 표시"],
      summary:
        "JavaScript로 날씨 정보를 불러와 지역별 기온을 표시한 프로젝트입니다.",
      features: [
        "JavaScript로 외부 날씨 정보를 비동기적으로 불러오는 로직 구현",
        "받아온 응답 데이터에서 지역별 기온 정보를 추출해 가공",
        "선택한 지역에 맞는 기온 정보를 사용자가 보기 쉽게 화면에 표시",
      ],
      pointUi:
        "지역별 기온 정보를 한눈에 확인할 수 있도록 핵심 수치를 중심으로 간결하게 배치했습니다.",
      pointData:
        "JavaScript 데이터 요청으로 날씨 정보를 받아온 뒤, 필요한 기온 값만 정리해 DOM에 동적으로 렌더링했습니다.",
      tags: ["JavaScript", "Weather API", "HTML5", "CSS3"],
    },
  };

  /* =========================================================
     Toast Helper
     ========================================================= */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  /* =========================================================
     Theme Toggle (Light / Dark)
     ========================================================= */
  const themeToggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"
      );
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("profile-theme");
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
      return;
    }
    applyTheme("light");
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextTheme =
        root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("profile-theme", nextTheme);
    });
  }

  /* =========================================================
     Print / Save as PDF Resume
     ========================================================= */
  const printResumeBtn = document.getElementById("print-resume-btn");
  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => {
      window.print();
    });
  }

  /* =========================================================
     Mobile Navigation Menu
     ========================================================= */
  const menuToggleBtn = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  function setMenuOpen(open) {
    if (!siteNav || !menuToggleBtn) return;
    siteNav.classList.toggle("is-open", open);
    menuToggleBtn.setAttribute("aria-expanded", String(open));
    menuToggleBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  if (menuToggleBtn && siteNav) {
    menuToggleBtn.addEventListener("click", () => {
      const isOpen = siteNav.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    siteNav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  /* =========================================================
     Scroll Reveal & Active Navigation Link
     ========================================================= */
  function initObservers() {
    const revealEls = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* =========================================================
     Project Filter (전체 / React / JavaScript)
     ========================================================= */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  /* =========================================================
     Project Detail Modal
     ========================================================= */
  const modal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalSummary = document.getElementById("modal-summary");
  const modalFeatures = document.getElementById("modal-features");
  const modalPointUi = document.getElementById("modal-point-ui");
  const modalPointData = document.getElementById("modal-point-data");
  const modalTags = document.getElementById("modal-tags");

  let lastFocusedEl = null;

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECTS[projectId];
    if (!data || !modal) return;

    lastFocusedEl = triggerEl || document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalPointUi.textContent = data.pointUi;
    modalPointData.textContent = data.pointData;

    modalMeta.innerHTML = "";
    data.meta.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "modal-meta-chip";
      chip.textContent = item;
      modalMeta.appendChild(chip);
    });

    modalFeatures.innerHTML = "";
    data.features.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalFeatures.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.dataset.openProject, btn);
    });
  });

  document.querySelectorAll("[data-link-notice]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const label = link.dataset.linkNotice;
      showToast(`${label} 주소를 index.html에서 실제 URL로 연결해 주세요.`);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
      setMenuOpen(false);
    }
  });

  /* =========================================================
     Copy Email Address
     ========================================================= */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.copyEmail;
      if (!email) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const tempInput = document.createElement("input");
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
        }
        showToast("이메일 주소를 클립보드에 복사했습니다.");
      } catch {
        showToast("복사에 실패했습니다. 이메일 주소를 직접 선택해 주세요.");
      }
    });
  });

  /* =========================================================
     Demo Contact Form
     ========================================================= */
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !message) {
        showToast("담당자명, 이메일, 메시지를 모두 입력해 주세요.");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showToast("올바른 이메일 형식을 입력해 주세요.");
        return;
      }

      contactForm.reset();
      showToast(`${name}님, 메시지가 접수되었습니다! (예시 동작)`);
    });
  }

  /* =========================================================
     Initialize
     ========================================================= */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initObservers();
})();
