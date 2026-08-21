// =========================================================
// THEME.JS
// Tính năng 4 — Dark mode
// =========================================================

export function initTheme() {
    const button = document.getElementById(
        "theme-toggle"
    );

    if (!button) return;


    const updateButton = (isDark) => {
        button.setAttribute(
            "aria-checked",
            String(isDark)
        );

        button.setAttribute(
            "aria-label",
            isDark
                ? "Chuyển sang chế độ sáng"
                : "Chuyển sang chế độ tối"
        );
    };


    const isDark =
        document.documentElement.classList.contains(
            "dark"
        );


    updateButton(isDark);


    button.addEventListener("click", () => {
        const nextDark =
            !document.documentElement.classList.contains(
                "dark"
            );


        document.documentElement.classList.toggle(
            "dark",
            nextDark
        );


        localStorage.setItem(
            "theme",
            nextDark ? "dark" : "light"
        );


        updateButton(nextDark);
    });
}