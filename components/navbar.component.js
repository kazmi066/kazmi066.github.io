class SiteNavbarComponent extends HTMLElement {
  connectedCallback() {
    const onSkills = /\/skills(\.html)?\/?$/.test(window.location.pathname);

    this.innerHTML = `
      <header class="site-header shell">
        <div class="site-header-bar">
          <a class="brand" href="/" aria-label="Awais Abbas, home">
            <img src="/assets/myself-96.jpg" alt="" width="36" height="36" decoding="async">
            <span>
              <span class="brand-name">Awais Abbas</span>
              <span class="brand-role">Software Engineer</span>
            </span>
          </a>
          <nav class="site-nav" aria-label="Primary">
            <a class="nav-link" href="/skills.html"${onSkills ? ' aria-current="page"' : ""}>Skills</a>
          </nav>
        </div>
      </header>
    `;

    // The bar gets a glass background once the page scrolls under it.
    const header = this.querySelector(".site-header");
    const sync = () => header.toggleAttribute("data-scrolled", window.scrollY > 8);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
  }
}

customElements.define("site-navbar", SiteNavbarComponent);
