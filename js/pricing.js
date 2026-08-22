export function initPricing() {
    const toggle = document.getElementById("pricing-toggle");
    const dot = document.getElementById("pricing-toggle-dot");
    const monthlyLabel = document.getElementById("pricing-monthly-label");
    const yearlyLabel = document.getElementById("pricing-yearly-label");
    const prices = document.querySelectorAll("[data-price]");

    if (!toggle || !dot || !monthlyLabel || !yearlyLabel) return;

    let yearly = false;

    function updatePricing() {
        toggle.setAttribute("aria-checked", String(yearly));

        toggle.setAttribute(
            "aria-label",
            yearly
                ? "Chuyển sang giá theo tháng"
                : "Chuyển sang giá theo năm"
        );

        dot.classList.toggle("translate-x-5", yearly);

        monthlyLabel.classList.toggle("font-semibold", !yearly);
        yearlyLabel.classList.toggle("font-semibold", yearly);

        prices.forEach((price) => {
            const value = yearly
                ? Number(price.dataset.yearly)
                : Number(price.dataset.monthly);

            price.textContent =
                value.toLocaleString("vi-VN") + " ₫";
        });
    }

    toggle.addEventListener("click", () => {
        yearly = !yearly;
        updatePricing();
    });

    updatePricing();
}