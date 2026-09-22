const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  mobileNav.classList.toggle("open", !expanded);
});

mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    mobileNav.classList.remove("open");
  });
});

const workspace = document.querySelector(".workspace-wrap");
if (workspace && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  workspace.addEventListener("pointermove", (event) => {
    const bounds = workspace.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    workspace.querySelector(".workspace-card").style.transform =
      `perspective(900px) rotateY(${x * -12 - 10}deg) rotateX(${y * 7 + 4}deg)`;
  });
  workspace.addEventListener("pointerleave", () => {
    workspace.querySelector(".workspace-card").style.transform =
      "perspective(900px) rotateY(-10deg) rotateX(4deg)";
  });
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth) * 100;
    const y = (event.clientY / window.innerHeight) * 100;
    const hue = 326 + (x / 100) * 28 + (y / 100) * 16;

    document.documentElement.style.setProperty("--cursor-x", `${x}%`);
    document.documentElement.style.setProperty("--cursor-y", `${y}%`);
    document.documentElement.style.setProperty("--cursor-hue", hue.toFixed(0));
  });
}
