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

    function getErrorElement(field) {
        const errorId = `${field.id}-error`;
        let error = document.getElementById(errorId);

        if (!error) {
            error = document.createElement("p");
            error.id = errorId;
            error.className = "mt-1.5 text-sm text-red-600";
            error.setAttribute("role", "alert");

            field.insertAdjacentElement("afterend", error);

            const describedBy =
                field.getAttribute("aria-describedby");

            field.setAttribute(
                "aria-describedby",
                describedBy
                    ? `${describedBy} ${errorId}`
                    : errorId
            );
        }

        return error;
    }

    function setError(field, message) {
        const error = getErrorElement(field);

        error.textContent = message;

        field.setAttribute("aria-invalid", "true");
    }

    function clearError(field) {
        const error = document.getElementById(
            `${field.id}-error`
        );

        if (error) {
            error.textContent = "";
        }

        field.removeAttribute("aria-invalid");
    }

    function validateField(field) {
        clearError(field);

        if (field === hoTen) {
            if (!hoTen.value.trim()) {
                setError(
                    hoTen,
                    "Vui lòng nhập họ và tên."
                );
                return false;
            }

            if (hoTen.value.trim().length < 2) {
                setError(
                    hoTen,
                    "Họ và tên phải có ít nhất 2 ký tự."
                );
                return false;
            }
        }

        if (field === email) {
            if (!email.value.trim()) {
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

        if (field === dienThoai) {
            if (!dienThoai.value.trim()) {
                setError(
                    dienThoai,
                    "Vui lòng nhập số điện thoại."
                );
                return false;
            }

            if (!/^0[0-9]{9}$/.test(dienThoai.value.trim())) {
                setError(
                    dienThoai,
                    "Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0."
                );
                return false;
            }
        }

        if (field === chuDe) {
            if (!chuDe.value) {
                setError(
                    chuDe,
                    "Vui lòng chọn chủ đề."
                );
                return false;
            }
        }

        if (field === noiDung) {
            if (!noiDung.value.trim()) {
                setError(
                    noiDung,
                    "Vui lòng nhập nội dung."
                );
                return false;
            }

            if (noiDung.value.trim().length < 10) {
                setError(
                    noiDung,
                    "Nội dung phải có ít nhất 10 ký tự."
                );
                return false;
            }
        }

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

    fields.forEach((field) => {
        if (!field) return;

        field.addEventListener("blur", () => {
            validateField(field);
        });

        field.addEventListener("input", () => {
            if (field.getAttribute("aria-invalid") === "true") {
                validateField(field);
            }
        });

        field.addEventListener("change", () => {
            if (field.getAttribute("aria-invalid") === "true") {
                validateField(field);
            }
        });
    });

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

        if (firstInvalidField) {
            firstInvalidField.focus();
            return;
        }

        alert("Gửi liên hệ thành công!");

        form.reset();

        fields.forEach((field) => {
            if (field) {
                clearError(field);
            }
        });
    });
});