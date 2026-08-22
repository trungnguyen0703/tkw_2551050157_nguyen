export function initReveal() {
    const items = document.querySelectorAll("[data-reveal]");

    if (!items.length) return;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Nếu người dùng không muốn animation
    if (reduceMotion) {
        items.forEach((item) => {
            item.classList.add("is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                // Hiện rồi thì không cần theo dõi nữa
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.1
        }
    );

    items.forEach((item) => {
        observer.observe(item);
    });
}