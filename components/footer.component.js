const FOOTER_LINKS = [
  { label: "Email", href: "mailto:awaisabbas47@gmail.com" },
  { label: "GitHub", href: "https://github.com/kazmi066" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kazmi066" },
  { label: "Stack Overflow", href: "https://stackoverflow.com/users/14061728/kazmi066" },
  { label: "Dev.to", href: "https://dev.to/kazmi066" },
];

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const links = FOOTER_LINKS.map(({ label, href }) => {
      const external = href.startsWith("http");
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      const note = external ? '<span class="sr-only"> (opens in new tab)</span>' : "";
      return `<li><a class="text-link" href="${href}"${attrs}>${label}${note}</a></li>`;
    }).join("");

    this.innerHTML = `
      <footer class="site-footer">
        <p>© ${new Date().getFullYear()} Awais Abbas <span class="clock" aria-label="Local time in Islamabad"></span></p>
        <ul class="footer-links">${links}</ul>
      </footer>
    `;

    const clock = this.querySelector(".clock");
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Karachi",
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => {
      clock.textContent = `· Islamabad ${format.format(new Date())}`;
    };
    tick();
    setTimeout(() => {
      tick();
      setInterval(tick, 60_000);
    }, 60_000 - (Date.now() % 60_000));
  }
}

customElements.define("site-footer", SiteFooter);
