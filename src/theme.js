(() => {
    const key = "site-theme";
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    function storedTheme() {
        const value = localStorage.getItem(key);
        return value === "dark" || value === "light" ? value : null;
    }

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;
        document.documentElement.style.colorScheme = theme;
        const toggle = document.querySelector("#theme-toggle");
        if (toggle) {
            const dark = theme === "dark";
            toggle.textContent = dark ? "☀" : "☾";
            toggle.setAttribute("aria-label", dark ? "Usar modo claro" : "Usar modo oscuro");
            toggle.setAttribute("aria-pressed", String(dark));
            toggle.title = dark ? "Modo claro" : "Modo oscuro";
        }
    }

    let activeTheme = storedTheme() || (media.matches ? "dark" : "light");
    applyTheme(activeTheme);

    const toggle = document.createElement("button");
    toggle.id = "theme-toggle";
    toggle.className = "theme-toggle";
    toggle.type = "button";
    document.body.appendChild(toggle);

    toggle.addEventListener("click", () => {
        activeTheme = activeTheme === "dark" ? "light" : "dark";
        localStorage.setItem(key, activeTheme);
        applyTheme(activeTheme);
    });

    applyTheme(activeTheme);

    media.addEventListener?.("change", (event) => {
        if (!storedTheme()) {
            activeTheme = event.matches ? "dark" : "light";
            applyTheme(activeTheme);
        }
    });
})();
