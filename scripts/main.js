import { blogs } from "../data/blogs.js";
import { projects, workingOn, codepens } from "../data/projects.js";
import { roles } from "../data/experience.js";
import { stack } from "../data/stack.js";

const ARROW = `<svg class="ARROW_CLASS" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;
const arrow = (className) => ARROW.replace("ARROW_CLASS", className);
const NEW_TAB = '<span class="sr-only"> (opens in new tab)</span>';

const escape = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const fill = (id, html) => {
  const node = document.getElementById(id);
  if (node) node.innerHTML = html;
  return node;
};

function renderProjects() {
  fill(
    "projects",
    projects
      .map((p, i) => {
        const media = p.og
          ? `<div class="project-frame"><img class="project-shot" src="${p.og}" alt="" width="800" height="420" decoding="async"${i > 0 ? ' loading="lazy"' : ""}></div>`
          : `<span class="project-badge" aria-hidden="true"><img src="${p.logo}" alt="" width="20" height="20" decoding="async" loading="lazy"></span>`;
        const metrics = p.metrics?.length
          ? `<div class="project-metrics">${p.metrics.map((m) => `<span>${escape(m)}</span>`).join("")}</div>`
          : "";
        return `
          <li class="reveal${p.wide ? " wide" : ""}" style="--d: ${(i % 2) * 60}ms">
            <div class="spotlight">
              <a class="project-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
                ${media}
                <div class="project-body">
                  <div class="project-top">
                    <h3 class="project-title">${escape(p.title)}</h3>
                    <span class="project-domain">${escape(p.host)}${arrow("project-arrow")}</span>
                  </div>
                  <p class="project-desc">${escape(p.description)}</p>
                  ${metrics}
                </div>
                ${NEW_TAB}
              </a>
            </div>
          </li>`;
      })
      .join(""),
  );

  // Light the card border where the pointer is.
  document.querySelectorAll(".spotlight").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

const platform = (url) => {
  const host = new URL(url).host;
  if (host.includes("medium")) return "Medium";
  if (host.includes("hashnode")) return "Hashnode";
  if (host.includes("dev.to")) return "Dev.to";
  return host.replace(/^www\./, "");
};

const row = (title, meta, url, index) => `
  <li class="reveal" style="--d: ${Math.min(index, 6) * 30}ms">
    <a class="row" href="${url}" target="_blank" rel="noopener noreferrer">
      <span class="row-main"><span class="row-title">${escape(title)}</span></span>
      <span class="row-meta">${meta}</span>
      ${NEW_TAB}
    </a>
  </li>`;

function renderRows() {
  fill("writing", blogs.map((b, i) => row(b.title, platform(b.url), b.url, i)).join(""));
  fill("codepens", codepens.map((c, i) => row(c.title, "CodePen", c.url, i)).join(""));
}

function renderExperience() {
  fill(
    "experience",
    roles
      .map(
        (r, i) => `
        <li class="reveal" style="--d: ${i * 60}ms">
          <div class="role-top">
            <p class="role-name">
              <a href="${r.url}" target="_blank" rel="noopener noreferrer">${escape(r.company)}${NEW_TAB}</a>
              <span class="role-title">${escape(r.role)}</span>
            </p>
            <span class="role-period">${escape(r.period)}</span>
          </div>
        </li>`,
      )
      .join(""),
  );
}

function renderStack() {
  fill(
    "stack",
    stack
      .map(
        (group, i) => `
        <div class="stack-group reveal" style="--d: ${i * 60}ms">
          <h3 id="stack-${group.id}">${escape(group.title)}</h3>
          <ul class="chips" aria-labelledby="stack-${group.id}">
            ${group.items
              .map(
                (item) => `
              <li>
                <a class="chip" href="${item.url}" target="_blank" rel="noopener noreferrer">
                  <img src="${item.icon}" alt="" width="16" height="16" decoding="async" loading="lazy">
                  ${escape(item.name)}${NEW_TAB}
                </a>
              </li>`,
              )
              .join("")}
          </ul>
        </div>`,
      )
      .join(""),
  );
}

// "Working on" cycles through current projects.
function initRotator() {
  const node = document.getElementById("working-on");
  if (!node) return;
  const links = workingOn
    .map((title) => projects.find((p) => p.title === title))
    .filter(Boolean);
  node.innerHTML = links
    .map((p, i) => `<a href="${p.url}" target="_blank" rel="noopener noreferrer"${i === 0 ? " data-active" : ' tabindex="-1" aria-hidden="true"'}>${escape(p.title)}${NEW_TAB}</a>`)
    .join("");

  // Size the box to the widest name so the line doesn't jump.
  const items = [...node.children];
  node.style.width = `${Math.max(...items.map((a) => a.scrollWidth))}px`;

  if (items.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let current = 0;
  let paused = false;
  node.addEventListener("pointerenter", () => (paused = true));
  node.addEventListener("pointerleave", () => (paused = false));
  node.addEventListener("focusin", () => (paused = true));
  node.addEventListener("focusout", () => (paused = false));

  setInterval(() => {
    if (paused || document.hidden) return;
    const prev = items[current];
    current = (current + 1) % items.length;
    const next = items[current];
    prev.removeAttribute("data-active");
    prev.setAttribute("data-leaving", "");
    prev.setAttribute("tabindex", "-1");
    prev.setAttribute("aria-hidden", "true");
    next.removeAttribute("data-leaving");
    next.removeAttribute("tabindex");
    next.removeAttribute("aria-hidden");
    next.setAttribute("data-active", "");
    setTimeout(() => prev.removeAttribute("data-leaving"), 450);
  }, 2600);
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.setAttribute("data-shown", ""));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-shown", "");
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  items.forEach((el) => io.observe(el));
}

renderProjects();
renderRows();
renderExperience();
renderStack();
initRotator();
initReveal();
