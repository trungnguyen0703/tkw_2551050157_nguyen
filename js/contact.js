document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    if (!form) return;

    const hoTen = document.getElementById("ho-ten");
    const email = document.getElementById("email");
    const dienThoai = document.getElementById("dien-thoai");
    const chuDe = document.getElementById("chu-de");
    const noiDung = document.getElementById("noi-dung");
    const dongY = document.getElementById("dong-y");

    const fields = [
        hoTen,
        email,
        dienThoai,
        chuDe,
        noiDung,
        dongY
    ];

    /* =========================
       TẠO KHU VỰC BÁO LỖI
       ========================= */

    function getErrorElement(field) {
        const errorId = `${field.id}-error`;
        let error = document.getElementById(errorId);

        if (!error) {
            error = document.createElement("p");

            error.id = errorId;
            error.className = "mt-1.5 text-sm text-red-600";
            error.setAttribute("role", "alert");

            field.insertAdjacentElement("afterend", error);
        }

        const describedBy =
            field.getAttribute("aria-describedby") || "";

        const ids = describedBy.split(" ").filter(Boolean);

        if (!ids.includes(errorId)) {
            ids.push(errorId);
        }

        field.setAttribute(
            "aria-describedby",
            ids.join(" ")
        );

        return error;
    }

    /* =========================
       HIỂN THỊ LỖI
       ========================= */

    function setError(field, message) {
        const error = getErrorElement(field);

        error.textContent = message;

        field.setAttribute("aria-invalid", "true");
    }

    /* =========================
       XÓA LỖI
       ========================= */

    function clearError(field) {
        const error = document.getElementById(
            `${field.id}-error`
        );

        if (error) {
            error.textContent = "";
        }

        field.removeAttribute("aria-invalid");
    }

    /* =========================
       VALIDATION
       ========================= */

    function validateField(field) {
        if (!field) return true;

        clearError(field);

        /* HỌ TÊN */
        if (field === hoTen) {
            const value = hoTen.value.trim();

            if (!value) {
                setError(
                    hoTen,
                    "Vui lòng nhập họ và tên."
                );
                return false;
            }

            if (value.length < 2) {
                setError(
                    hoTen,
                    "Họ và tên phải có ít nhất 2 ký tự."
                );
                return false;
            }
        }

        /* EMAIL */
        if (field === email) {
            const value = email.value.trim();

            if (!value) {
                setError(
                    email,
                    "Vui lòng nhập email."
                );
                return false;
            }

            if (!email.validity.valid) {
                setError(
                    email,
                    "Vui lòng nhập email hợp lệ."
                );
                return false;
            }
        }

        /* SỐ ĐIỆN THOẠI */
        if (field === dienThoai) {
            const value = dienThoai.value.trim();

            if (!value) {
                setError(
                    dienThoai,
                    "Vui lòng nhập số điện thoại."
                );
                return false;
            }

            if (!/^0[0-9]{9}$/.test(value)) {
                setError(
                    dienThoai,
                    "Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0."
                );
                return false;
            }
        }

        /* CHỦ ĐỀ */
        if (field === chuDe) {
            if (!chuDe.value) {
                setError(
                    chuDe,
                    "Vui lòng chọn chủ đề."
                );
                return false;
            }
        }

        /* NỘI DUNG */
        if (field === noiDung) {
            const value = noiDung.value.trim();

            if (!value) {
                setError(
                    noiDung,
                    "Vui lòng nhập nội dung."
                );
                return false;
            }

            if (value.length < 10) {
                setError(
                    noiDung,
                    "Nội dung phải có ít nhất 10 ký tự."
                );
                return false;
            }
        }

        /* ĐỒNG Ý */
        if (field === dongY) {
            if (!dongY.checked) {
                setError(
                    dongY,
                    "Vui lòng đồng ý với điều khoản."
                );
                return false;
            }
        }

        return true;
    }

    /* =========================
       VALIDATION KHI NHẬP
       ========================= */

    fields.forEach((field) => {
        if (!field) return;

        field.addEventListener("blur", () => {
            validateField(field);
        });

        field.addEventListener("input", () => {
            if (
                field.getAttribute("aria-invalid") === "true"
            ) {
                validateField(field);
            }
        });

        field.addEventListener("change", () => {
            if (
                field.getAttribute("aria-invalid") === "true"
            ) {
                validateField(field);
            }
        });
    });

    /* =========================
       SUBMIT FORM
       ========================= */

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let firstInvalidField = null;

        fields.forEach((field) => {
            if (!field) return;

            const valid = validateField(field);

            if (!valid && !firstInvalidField) {
                firstInvalidField = field;
            }
        });

        /* CÓ LỖI */
        if (firstInvalidField) {
            firstInvalidField.focus();
            return;
        }

        /* THÀNH CÔNG */
        alert("Gửi liên hệ thành công!");

        form.reset();

        fields.forEach((field) => {
            if (field) {
                clearError(field);
            }
        });
    });
});