// =========================================================
// FAQ.JS
// Tính năng 3 — Accordion FAQ
// Event delegation
// Mỗi lần chỉ mở một mục
// =========================================================

export function initFaq() {
    const root = document.getElementById("faq");

    if (!root) return;


    const triggers = root.querySelectorAll(
        "[data-faq-trigger]"
    );


    function setOpen(trigger, open) {
        const panelId =
            trigger.getAttribute("aria-controls");

        const panel =
            document.getElementById(panelId);

        if (!panel) return;


        trigger.setAttribute(
            "aria-expanded",
            String(open)
        );


        panel.hidden = !open;
    }


    // Trạng thái ban đầu
    triggers.forEach((trigger) => {
        const open =
            trigger.getAttribute(
                "aria-expanded"
            ) === "true";

        setOpen(trigger, open);
    });


    // EVENT DELEGATION
    root.addEventListener("click", (event) => {
        const trigger = event.target.closest(
            "[data-faq-trigger]"
        );

        if (!trigger) return;


        const willOpen =
            trigger.getAttribute(
                "aria-expanded"
            ) !== "true";


        // Đóng tất cả
        triggers.forEach((item) => {
            setOpen(item, false);
        });


        // Mở đúng cái vừa bấm
        if (willOpen) {
            setOpen(trigger, true);
        }
    });
}