(() => {
  "use strict";

  const zh = document.documentElement.lang === "zh-CN";
  const config = window.WAREHOUSE_CONFIG;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const text = (en, cn) => zh ? cn : en;

  function initMenu(boxSelector, buttonSelector) {
    const box = $(boxSelector);
    const button = $(buttonSelector);
    if (!box || !button) return;
    const close = () => {
      box.classList.remove("is-open");
      button.setAttribute("aria-expanded", "false");
    };
    button.addEventListener("click", () => {
      const open = box.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (event) => {
      if (!box.contains(event.target)) close();
    });
    box.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        close();
        button.focus();
      }
    });
  }

  function initTheme() {
    const box = $("[data-theme-box]");
    if (!box) return;
    let choice = "dark";
    try { choice = localStorage.getItem("warehouse-theme") || "dark"; } catch {}
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const apply = (value) => {
      choice = ["dark", "light", "system"].includes(value) ? value : "dark";
      document.documentElement.dataset.theme = choice === "system" ? (media.matches ? "light" : "dark") : choice;
      $$("[data-theme-option]").forEach((item) => {
        const active = item.dataset.themeOption === choice;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      try { localStorage.setItem("warehouse-theme", choice); } catch {}
    };
    $$("[data-theme-option]").forEach((item) => item.addEventListener("click", () => {
      apply(item.dataset.themeOption);
      box.classList.remove("is-open");
      $("[data-theme-button]").setAttribute("aria-expanded", "false");
    }));
    media.addEventListener("change", () => { if (choice === "system") apply(choice); });
    apply(choice);
    initMenu("[data-theme-box]", "[data-theme-button]");
  }

  function initProfile() {
    const host = $("[data-public-profile]");
    if (!host) return;
    const today = new Date();
    const isChristmas = today.getMonth() === 11 && today.getDate() >= 24 && today.getDate() <= 26;
    const avatar = isChristmas ? "user-christmas.png" : "user.png";
    host.innerHTML = `
      <div class="profile-head">
        <div class="avatar-ring"><img src="./assets/img/${avatar}" alt="THDeb"></div>
        <div class="profile-copy">
          <h1 class="username">THDeb (TouhouDebian)</h1>
          <p class="lead">${text("Welcome to THDeb's project repository website.", "欢迎来到 THDeb 的项目仓库网站。")}</p>
          <p class="sublead">${text("These are the social media links I use most often.", "以下是我常用的社交媒体链接。")}</p>
        </div>
      </div>
      <div class="contact-list">
        <div class="contact-row">
          <img class="contact-icon" src="./assets/img/favicon.svg" alt="" width="128" height="128">
          <div class="contact-main"><span class="contact-platform">${text("Personal Blog", "个人博客")}</span>
            <a class="link-line" href="https://blog.thdeb.us.ci" target="_blank" rel="noopener noreferrer">blog.thdeb.us.ci</a>
          </div>
        </div>
        <div class="contact-row">
          <img class="contact-icon" src="./assets/img/gmail.png" alt="" width="128" height="128">
          <div class="contact-main"><span class="contact-platform">Gmail</span>
            <a class="link-line" href="mailto:touhoudebian@gmail.com">touhoudebian@gmail.com</a>
          </div>
        </div>
        <div class="contact-row">
          <img class="contact-icon" src="./assets/img/github.png" alt="" width="128" height="128">
          <div class="contact-main"><span class="contact-platform">GitHub</span>
            <a class="link-line" href="${config.githubUrl}" target="_blank" rel="noopener noreferrer">github.com/TouhouDebian</a>
          </div>
        </div>
        ${[
          ["pixiv", "Pixiv", "https://www.pixiv.net/users/117031053", "pixiv.net/users/117031053"],
          ["twitter", "X / Twitter", "https://x.com/touhoudebian", "x.com/touhoudebian"],
          ["bluesky", "Bluesky", "https://bsky.app/profile/touhoudebian.bsky.social", "touhoudebian.bsky.social"],
          ["bilibili", "Bilibili", "https://space.bilibili.com/513026513", "space.bilibili.com/513026513"],
          ["youtube", "YouTube", "https://www.youtube.com/@touhoudebian", "youtube.com/@touhoudebian"]
        ].map(([icon, label, url, value]) => `
          <div class="contact-row">
            <img class="contact-icon" src="./assets/img/${icon}.${["twitter", "bluesky", "pixiv"].includes(icon) ? "svg" : "png"}" alt="" width="128" height="128">
            <div class="contact-main"><span class="contact-platform">${label}</span>
              ${url ? `<a class="link-line" href="${url}" target="_blank" rel="noopener noreferrer">${value}</a>` : `<span class="green-text">${value}</span>`}
            </div>
          </div>`).join("")}
      </div>`;
  }

  function updateAboutUptime() {
    const start = new Date(2026, 5, 16);
    const now = new Date();
    const days = Math.max(0, Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / 86400000));
    $$("[data-site-uptime-duration]").forEach((element) => {
      element.textContent = text(`${days} days`, `${days} 天`);
    });
  }

  $$("[data-language-item]").forEach((item) => item.addEventListener("click", () => {
    window.location.href = item.dataset.target;
  }));
  initMenu("[data-language-box]", "[data-language-button]");
  initTheme();
  initProfile();
  updateAboutUptime();
})();
