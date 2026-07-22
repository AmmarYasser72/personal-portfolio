const root = document.documentElement;
const storageKey = "portfolio-theme";
const themeToggle = document.querySelector("[data-theme-toggle]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const header = document.querySelector("[data-header]");
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");
const yearSlot = document.querySelector("[data-year]");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const systemThemeQuery = window.matchMedia("(prefers-color-scheme: light)");

const getStoredTheme = () => localStorage.getItem(storageKey);

const getSystemTheme = () => (systemThemeQuery.matches ? "light" : "dark");

const getCurrentTheme = () => root.dataset.theme || getStoredTheme() || getSystemTheme();

const syncThemeControls = () => {
  if (!themeToggle) {
    return;
  }

  const theme = getCurrentTheme();
  const isLight = theme === "light";

  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeToggle.setAttribute("title", isLight ? "Switch to dark theme" : "Switch to light theme");

  if (themeMeta) {
    themeMeta.setAttribute("content", isLight ? "#ffffff" : "#0f1418");
  }
};

const setTheme = (theme, shouldStore = false) => {
  root.dataset.theme = theme;

  if (shouldStore) {
    localStorage.setItem(storageKey, theme);
  }

  syncThemeControls();
};

const closeMenu = () => {
  if (!menu || !menuToggle) {
    return;
  }

  menu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
};

const setFormStatus = (message, type) => {
  if (!formStatus) {
    return;
  }

  formStatus.textContent = message;
  formStatus.className = `form-status is-${type}`;
};

const validateForm = () => {
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  let firstInvalidField = null;

  fields.forEach((field) => {
    const isInvalid = !field.checkValidity();
    field.setAttribute("aria-invalid", String(isInvalid));

    if (isInvalid && !firstInvalidField) {
      firstInvalidField = field;
    }
  });

  if (firstInvalidField) {
    firstInvalidField.focus();
    setFormStatus("Please complete the highlighted fields before sending.", "error");
    return false;
  }

  return true;
};

setTheme(getStoredTheme() || getSystemTheme());
syncThemeControls();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = getCurrentTheme() === "light" ? "dark" : "light";
    setTheme(nextTheme, true);
  });
}

systemThemeQuery.addEventListener("change", () => {
  if (!getStoredTheme()) {
    setTheme(getSystemTheme());
  }
});

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  menu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeMenu();
    }
  });
}

if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

if (contactForm) {
  contactForm.addEventListener("input", (event) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      event.target.setAttribute("aria-invalid", String(!event.target.checkValidity()));
    }
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const data = new FormData(contactForm);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

    setFormStatus("Opening your email app with the message ready to send.", "success");
    contactForm.reset();
    contactForm.querySelectorAll("[aria-invalid]").forEach((field) => {
      field.removeAttribute("aria-invalid");
    });

    window.location.href = `mailto:ay109543@gmail.com?subject=${subject}&body=${body}`;
  });
}

if (yearSlot) {
  yearSlot.textContent = new Date().getFullYear();
}
