// =========================================================
// SLIDER.JS
// Tính năng 6 — Slider cảm nhận
// Tự viết
// inert cho slide ẩn
// dots sinh bằng JS
// autoplay
// pause khi người dùng tương tác
// =========================================================

export function initSlider() {
    const root = document.getElementById(
        "testimonial-slider"
    );

    if (!root) return;


    const track = root.querySelector(
        "[data-slider-track]"
    );

    const slides = Array.from(
        root.querySelectorAll(
            "[data-slide]"
        )
    );

    const previousButton =
        root.querySelector(
            "[data-slider-prev]"
        );

    const nextButton =
        root.querySelector(
            "[data-slider-next]"
        );

    const dotsContainer =
        root.querySelector(
            "[data-slider-dots]"
        );


    if (
        !track ||
        slides.length === 0 ||
        !previousButton ||
        !nextButton ||
        !dotsContainer
    ) {
        return;
    }


    let index = 0;

    let timer = null;


    // =====================================================
    // TẠO DOTS BẰNG JS
    // =====================================================

    slides.forEach((_, i) => {
        const dot = document.createElement(
            "button"
        );

        dot.type = "button";

        dot.className =
            "h-2.5 w-2.5 rounded-full bg-line";

        dot.setAttribute(
            "aria-label",
            `Chuyển đến cảm nhận ${i + 1}`
        );

        dot.addEventListener(
            "click",
            () => {
                go(i);
            }
        );

        dotsContainer.appendChild(dot);
    });


    const dots = Array.from(
        dotsContainer.children
    );


    // =====================================================
    // CHUYỂN SLIDE
    // =====================================================

    function go(next) {
        index =
            (next + slides.length) %
            slides.length;


        track.style.transform =
            `translateX(-${index * 100}%)`;


        slides.forEach((slide, i) => {
            slide.toggleAttribute(
                "inert",
                i !== index
            );
        });


        dots.forEach((dot, i) => {
            dot.classList.toggle(
                "bg-brand-600",
                i === index
            );

            dot.classList.toggle(
                "bg-line",
                i !== index
            );

            dot.setAttribute(
                "aria-current",
                i === index
                    ? "true"
                    : "false"
            );
        });
    }


    // =====================================================
    // NÚT TRƯỚC / SAU
    // =====================================================

    previousButton.addEventListener(
        "click",
        () => {
            go(index - 1);
        }
    );


    nextButton.addEventListener(
        "click",
        () => {
            go(index + 1);
        }
    );


    // =====================================================
    // AUTOPLAY
    // =====================================================

    function stop() {
        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }
    }


    function start() {
        stop();

        timer = setInterval(() => {
            go(index + 1);
        }, 5000);
    }


    // Dừng khi chuột vào
    root.addEventListener(
        "mouseenter",
        stop
    );


    // Chạy lại khi chuột ra
    root.addEventListener(
        "mouseleave",
        start
    );


    // Dừng khi keyboard focus vào
    root.addEventListener(
        "focusin",
        stop
    );


    // Chạy lại khi focus ra
    root.addEventListener(
        "focusout",
        (event) => {
            if (!root.contains(event.relatedTarget)) {
                start();
            }
        }
    );


    // Tab trình duyệt
    document.addEventListener(
        "visibilitychange",
        () => {
            if (document.hidden) {
                stop();
            } else {
                start();
            }
        }
    );


    // Khởi tạo
    go(0);

    start();
}