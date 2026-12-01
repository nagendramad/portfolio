const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const roleText = document.getElementById("typing-role");
if (roleText && !prefersReducedMotion) {
  const roles = ["Aspiring Generative AI Engineer", "AI Developer", "Computer Science Student"];
  let roleIndex = 0;
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleText.classList.add("role-changing");
    window.setTimeout(() => {
      roleText.textContent = roles[roleIndex];
      roleText.classList.remove("role-changing");
    }, 180);
  }, 3200);
}

const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

const closeMenu = () => {
  menuButton?.setAttribute("aria-expanded", "false");
  mobileNav?.classList.remove("open");
};

menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  mobileNav?.classList.toggle("open", !expanded);
});

mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const visible = new Map();

  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });

      let bestId = "";
      let bestRatio = 0;
      visible.forEach((ratio, id) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      });

      if (bestId) setActive(bestId);
    },
    { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.6, 1] }
  );

  sections.forEach((section) => observer.observe(section));
}

const revealTargets = document.querySelectorAll("[data-reveal]");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealTargets.forEach((target) => target.classList.add("is-revealed"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
}

// Static contact handoff: accurately reports that the visitor's mail app opens.
document.getElementById("contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const fields = new FormData(form);
  const subject = encodeURIComponent(String(fields.get("subject") || "Portfolio contact").trim());
  const body = encodeURIComponent(`Name: ${String(fields.get("name")).trim()}\nEmail: ${String(fields.get("email")).trim()}\n\n${String(fields.get("message")).trim()}`);
  document.getElementById("contact-status").textContent = "Opening your email app with a draft. Please send it there to complete delivery.";
  window.location.href = `mailto:nagendramude031@gmail.com?subject=${subject}&body=${body}`;
});

// Local assistant answers only from the portfolio's published, approved facts.
const answerPortfolioQuestion = (question) => {
  const q = question.toLowerCase();
  if (/project|work|build/.test(q)) return "Featured entries include AI Exam Preparation, Bus Booking System, AI Smart Diet Planner, AI Email Assistant, and SafeSip. Some project implementation details are still to be confirmed.";
  if (/education|study|college|degree/.test(q)) return "Nagendra is pursuing a B.Tech in Computer Science and Engineering at Nalla Narasimha Reddy Group of Institutions, with expected graduation in 2027.";
  if (/contact|email|reach/.test(q)) return "Use nagendramude031@gmail.com, or the contact form to prepare an email draft. You can also connect through LinkedIn or GitHub.";
  if (/skill|technology|tech/.test(q)) return "The published skills include Python, LLMs and GenAI, AI APIs, RAG, vector databases, AI agents, LangChain, machine learning, and Git/GitHub. The portfolio avoids proficiency percentages.";
  if (/resume|résumé|cv/.test(q)) return "The résumé page is available from the hero. It can be printed or saved as PDF through your browser's print dialog.";
  if (/intern|certificate|certification|achievement|hackathon/.test(q)) return "The Experience section lists reported internship and course information with unverified items labeled, plus reported HackWithHyderabad 3.0 participation. No certificate is marked verified.";
  return "I don't have confirmed information about that in this portfolio. Please contact Nagendra directly for details.";
};
document.getElementById("assistant-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("assistant-question");
  document.getElementById("assistant-answer").textContent = answerPortfolioQuestion(input.value.trim());
});
document.querySelectorAll(".assistant-prompts button").forEach((button) => button.addEventListener("click", () => {
  const input = document.getElementById("assistant-question");
  input.value = button.textContent;
  document.getElementById("assistant-answer").textContent = answerPortfolioQuestion(input.value);
}));

// Reusable accessible project detail dialog, populated from each project card.
const projectDialog = document.getElementById("project-dialog");
document.querySelectorAll(".project-card").forEach((card) => {
  const content = card.querySelector(".project-card-content");
  if (!content) return;
  const action = document.createElement("button");
  action.type = "button";
  action.className = "project-detail-button";
  action.textContent = "View details";
  content.append(action);
  action.addEventListener("click", () => {
    document.getElementById("project-dialog-title").textContent = content.querySelector("h3")?.textContent || "Project details";
    document.getElementById("project-dialog-description").textContent = content.querySelector(":scope > p:not(.project-card-meta)")?.textContent || "Details to be confirmed.";
    const tags = document.getElementById("project-dialog-tags");
    tags.replaceChildren(...Array.from(content.querySelectorAll(".project-scope span"), (tag) => {
      const item = document.createElement("span");
      item.textContent = tag.textContent;
      return item;
    }));
    projectDialog?.showModal();
  });
});
document.querySelector(".dialog-close")?.addEventListener("click", () => projectDialog?.close());
projectDialog?.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
