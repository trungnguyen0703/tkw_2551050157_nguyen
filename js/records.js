const STORAGE_KEY = "teamflow_records";

const state = {
    records: [],
    query: "",
    category: "all",
    status: "all",
    sort: "date-desc",
    loading: true,
    error: null
};

const loadingState = document.getElementById("loading-state");
const errorState = document.getElementById("error-state");
const emptyState = document.getElementById("empty-state");
const dataState = document.getElementById("data-state");

const errorMessage = document.getElementById("error-message");
const recordsBody = document.getElementById("records-body");
const recordCount = document.getElementById("record-count");

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const statusFilter = document.getElementById("status-filter");
const sortSelect = document.getElementById("sort-select");

const recordForm = document.getElementById("record-form");
const rowTemplate = document.getElementById("row-template");

const restoreRecordsButton =
    document.getElementById("restore-records");


/* =========================
   LỌC + SẮP XẾP
   ========================= */

const sorters = {
    "date-desc": (a, b) => b.date.localeCompare(a.date),
    "date-asc": (a, b) => a.date.localeCompare(b.date),
    "amount-desc": (a, b) => b.amount - a.amount,
    "amount-asc": (a, b) => a.amount - b.amount,
    "weight-desc": (a, b) => b.weight - a.weight,
    "weight-asc": (a, b) => a.weight - b.weight
};

function visibleRecords() {
    const query = state.query.trim().toLowerCase();

    return [...state.records]
        .filter((record) => {
            return (
                state.category === "all" ||
                record.category === state.category
            );
        })
        .filter((record) => {
            return (
                state.status === "all" ||
                record.status === state.status
            );
        })
        .filter((record) => {
            return (
                !query ||
                record.trader.toLowerCase().includes(query)
            );
        })
        .sort(sorters[state.sort]);
}


/* =========================
   RENDER
   ========================= */

function render() {
    loadingState.classList.toggle(
        "hidden",
        !state.loading
    );

    errorState.classList.toggle(
        "hidden",
        !state.error
    );

    dataState.classList.toggle(
        "hidden",
        state.loading || Boolean(state.error)
    );

    const visible = visibleRecords();

    const isEmpty =
        !state.loading &&
        !state.error &&
        visible.length === 0;

    emptyState.classList.toggle(
        "hidden",
        !isEmpty
    );

    if (state.error) {
        errorMessage.textContent = state.error;
        return;
    }

    if (state.loading) {
        return;
    }

    recordCount.textContent =
        `Hiển thị ${visible.length} / ${state.records.length} bản ghi`;

    const rows = visible.map(buildRow);

    recordsBody.replaceChildren(...rows);
}


/* =========================
   TẠO DÒNG BẢNG
   ========================= */

function buildRow(record) {
    const row = rowTemplate.content
        .firstElementChild
        .cloneNode(true);

    row.querySelector("[data-cell='id']")
        .textContent = record.id;

    row.querySelector("[data-cell='trader']")
        .textContent = record.trader;

    row.querySelector("[data-cell='category']")
        .textContent = record.category;

    row.querySelector("[data-cell='status']")
        .textContent = record.status;

    row.querySelector("[data-cell='weight']")
        .textContent = record.weight;

    row.querySelector("[data-cell='amount']")
        .textContent =
        Number(record.amount).toLocaleString("vi-VN") + " ₫";

    row.querySelector("[data-cell='date']")
        .textContent = record.date;

    const deleteButton =
        row.querySelector("[data-delete]");

    deleteButton.addEventListener("click", () => {
        deleteRecord(record.id);
    });

    return row;
}


/* =========================
   DEBOUNCE
   ========================= */

function debounce(fn, delay = 300) {
    let timer;

    return (...args) => {
        clearTimeout(timer);

        timer = setTimeout(() => {
            fn(...args);
        }, delay);
    };
}


/* =========================
   LOCAL STORAGE
   ========================= */

function saveRecords() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state.records)
    );
}

function getSavedRecords() {
    const saved =
        localStorage.getItem(STORAGE_KEY);

    if (!saved) {
        return null;
    }

    try {
        const records = JSON.parse(saved);

        return Array.isArray(records)
            ? records
            : null;

    } catch {
        return null;
    }
}


/* =========================
   LOAD JSON
   ========================= */

async function loadRecords() {
    const savedRecords = getSavedRecords();

    if (savedRecords) {
        return savedRecords;
    }

    const response =
        await fetch("./data/records.json");

    if (!response.ok) {
        throw new Error(
            `HTTP ${response.status}`
        );
    }

    const records = await response.json();

    if (!Array.isArray(records)) {
        throw new Error(
            "Dữ liệu JSON không hợp lệ."
        );
    }

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(records)
    );

    return records;
}


/* =========================
   KHÔI PHỤC DỮ LIỆU MẪU
   ========================= */

async function restoreRecords() {
    if (!restoreRecordsButton) {
        return;
    }

    try {
        restoreRecordsButton.disabled = true;
        restoreRecordsButton.textContent =
            "Đang khôi phục...";

        const response =
            await fetch("./data/records.json", {
                cache: "no-store"
            });

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status}`
            );
        }

        const records = await response.json();

        if (!Array.isArray(records)) {
            throw new Error(
                "Dữ liệu mẫu không hợp lệ."
            );
        }

        state.records = records;

        saveRecords();

        state.query = "";
        state.category = "all";
        state.status = "all";
        state.sort = "date-desc";

        searchInput.value = "";
        categoryFilter.value = "all";
        statusFilter.value = "all";
        sortSelect.value = "date-desc";

        render();

        restoreRecordsButton.textContent =
            "Đã khôi phục";

        setTimeout(() => {
            restoreRecordsButton.textContent =
                "Khôi phục dữ liệu mẫu";
        }, 1500);

    } catch (error) {
        console.error(
            "Không thể khôi phục dữ liệu mẫu:",
            error
        );

        restoreRecordsButton.textContent =
            "Khôi phục thất bại";

        setTimeout(() => {
            restoreRecordsButton.textContent =
                "Khôi phục dữ liệu mẫu";
        }, 1500);

    } finally {
        restoreRecordsButton.disabled = false;
    }
}

restoreRecordsButton?.addEventListener(
    "click",
    restoreRecords
);


/* =========================
   THÊM RECORD
   ========================= */

function addRecord(formData) {
    const newId =
        state.records.reduce(
            (max, record) =>
                Math.max(
                    max,
                    Number(record.id) || 0
                ),
            0
        ) + 1;

    const record = {
        id: newId,
        trader: formData.get("trader").trim(),
        category: formData.get("category").trim(),
        status: formData.get("status"),
        weight: Number(formData.get("weight")),
        amount: Number(formData.get("amount")),
        date: formData.get("date")
    };

    state.records.push(record);

    saveRecords();

    state.query = "";

    searchInput.value = "";

    render();
}


/* =========================
   XÓA RECORD
   ========================= */

function deleteRecord(id) {
    state.records =
        state.records.filter(
            (record) => record.id !== id
        );

    saveRecords();

    render();
}


/* =========================
   EVENT TÌM KIẾM
   ========================= */

const handleSearch =
    debounce((event) => {
        state.query =
            event.target.value;

        render();
    }, 300);

searchInput.addEventListener(
    "input",
    handleSearch
);


/* =========================
   EVENT FILTER
   ========================= */

categoryFilter.addEventListener(
    "change",
    (event) => {
        state.category =
            event.target.value;

        render();
    }
);

statusFilter.addEventListener(
    "change",
    (event) => {
        state.status =
            event.target.value;

        render();
    }
);

sortSelect.addEventListener(
    "change",
    (event) => {
        state.sort =
            event.target.value;

        render();
    }
);


/* =========================
   TẠO OPTION FILTER
   ========================= */

function setupFilters() {
    const categories =
        [
            ...new Set(
                state.records.map(
                    (record) =>
                        record.category
                )
            )
        ];

    const statuses =
        [
            ...new Set(
                state.records.map(
                    (record) =>
                        record.status
                )
            )
        ];

    categories.forEach((category) => {
        const option =
            document.createElement("option");

        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);
    });

    statuses.forEach((status) => {
        const option =
            document.createElement("option");

        option.value = status;
        option.textContent = status;

        statusFilter.appendChild(option);
    });
}


/* =========================
   FORM THÊM RECORD
   ========================= */

recordForm.addEventListener(
    "submit",
    (event) => {
        event.preventDefault();

        const formData =
            new FormData(recordForm);

        addRecord(formData);

        recordForm.reset();
    }
);


/* =========================
   KHỞI ĐỘNG
   ========================= */

async function init() {
    render();

    try {
        state.records =
            await loadRecords();

        setupFilters();

    } catch (error) {
        state.error =
            `Không tải được dữ liệu: ${error.message}`;

    } finally {
        state.loading = false;

        render();
    }
}

init();


/* =========================
   THEME TOGGLE
   ========================= */

const themeToggle =
    document.getElementById("theme-toggle");

function updateThemeButton() {
    if (!themeToggle) {
        return;
    }

    const isDark =
        document.documentElement.classList.contains(
            "dark"
        );

    themeToggle.textContent =
        isDark ? "☀" : "◐";

    themeToggle.setAttribute(
        "aria-label",
        isDark
            ? "Chuyển sang giao diện sáng"
            : "Chuyển sang giao diện tối"
    );
}

themeToggle?.addEventListener(
    "click",
    () => {
        const isDark =
            document.documentElement.classList.contains(
                "dark"
            );

        const newTheme =
            isDark ? "light" : "dark";

        document.documentElement.classList.toggle(
            "dark",
            newTheme === "dark"
        );

        localStorage.setItem(
            "theme",
            newTheme
        );

        updateThemeButton();
    }
);

updateThemeButton();