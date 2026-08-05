const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function initInterface() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  const setMenu = (open) => {
    header?.classList.toggle("menu-active", open);
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu?.setAttribute("aria-hidden", String(!open));
  };
  toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

  const reveals = [...document.querySelectorAll(".reveal")];
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    reveals.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: .14, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach((item) => observer.observe(item));
  }

  document.querySelectorAll(".work-card").forEach((card) => {
    const video = card.querySelector("video");
    const button = card.querySelector("button");
    if (!video || !button) return;
    button.addEventListener("click", () => {
      document.querySelectorAll(".work-card video").forEach((other) => { if (other !== video) other.pause(); });
      if (video.paused) {
        video.play().then(() => { button.textContent = "PAUSE"; }).catch(() => {});
      } else {
        video.pause();
        button.textContent = "PLAY";
      }
    });
    video.addEventListener("ended", () => { button.textContent = "PLAY"; });
  });

  const form = document.querySelector("[data-contact-form]");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent("GreenTomato project inquiry");
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nProject / budget: ${data.get("budget")}\n\n${data.get("message")}`);
    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Opening your email app...";
    window.location.href = `mailto:babysharkdoludodo@gmail.com?subject=${subject}&body=${body}`;
  });
}

initInterface();
