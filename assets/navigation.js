(() => {
    const page = document.documentElement.lang;
    const menu = document.querySelector("[data-mobile-menu]");
    const toggle = document.querySelector("[data-menu-toggle]");
    const label = toggle.querySelector("[data-menu-label]");
    const idle = label.textContent;
    const show = open => {
        menu.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        label.textContent = open ? toggle.dataset.close : idle;
        document.body.classList.toggle("mobile-menu-open", open);
    };
    toggle.addEventListener("click", () => show(menu.hidden));
    menu.addEventListener("click", () => show(false));
    window.addEventListener("resize", () => { if (innerWidth >= 900 && !menu.hidden) show(false); });
    window.addEventListener("pageshow", () => show(false));
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !menu.hidden) {
            show(false);
            toggle.focus();
        }
    });
    document.querySelectorAll("[data-lang]").forEach(link => {
        link.addEventListener("click", e => {
            if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            const target = new URL(link.href);
            target.hash = location.hash;
            const sections = document.querySelectorAll("main > section[id]");
            for (const section of sections) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= innerHeight / 3 && rect.bottom > innerHeight / 3) {
                    target.hash = section.id === "top" ? "" : section.id;
                    break;
                }
            }
            link.href = target.href;
        });
    });
    if (page === "en" && new URL(location.href).searchParams.get("lang") === "en") {
        for (const link of document.querySelectorAll("a[href]")) {
            if (link.origin === location.origin && ["/support/", "/"].includes(link.pathname)
                && !link.hasAttribute("data-lang") && !link.getAttribute("href").startsWith("#")) {
                link.search = "?lang=en";
            }
        }
    }
    document.documentElement.classList.add("has-menu");
})();
