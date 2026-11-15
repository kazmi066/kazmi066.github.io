import { stack } from "../data/stack.js";

const logo = (icon) => {
  const img = (src, extra = "") =>
    `<img src="${src}" alt="" width="20" height="20" decoding="async" class="size-5 object-contain ${extra}">`;
  if (typeof icon === "string") return img(icon);
  return img(icon.light, "dark:hidden") + img(icon.dark, "hidden dark:block");
};

const row = (item) => `
  <li>
    <a href="${item.url}" target="_blank" rel="noopener noreferrer"
       class="group inline-flex items-center gap-3 py-1.5 no-underline">
      <span class="shrink-0" aria-hidden="true">${logo(item.icon)}</span>
      <span class="text-foreground group-hover:text-emerald-500 transition-colors">${item.name}<span class="sr-only"> (opens in new tab)</span></span>
    </a>
  </li>`;

const container = document.getElementById("stack-categories");
if (container) {
  container.innerHTML = stack
    .map(
      (category) => `
    <section aria-labelledby="stack-${category.id}">
      <h2 id="stack-${category.id}" class="flex items-baseline gap-2 text-lg font-medium">
        ${category.title}
        <span class="text-sm font-normal text-muted-foreground tabular-nums">${category.items.length}</span>
      </h2>
      <ul class="mt-2">${category.items.map(row).join("")}</ul>
    </section>`,
    )
    .join("");
}
