
/*
    Jahleel Roberts  - 2307549
    Toni-Ann Hepburn - 1901760
    Matthew Sullivan  - 2307072
    Nicholas Rose    - 2405383

    Mon @6pm
    Web Programming UE1
    November 26, 2026
    Group Assignment
*/

const filterForm = document.getElementById("student_filter_form");
const formFilter = document.getElementById("admin_form_selection");
const cohortFilter = document.getElementById("admin_cohort_selection");
const statusFilter = document.getElementById("admin_status_selection");
const searchInput = document.getElementById("admin_student_search");
const financeTableBody = document.getElementById("finance_table_body");
const totalPaidCell = document.getElementById("total_paid");
const clearFiltersButton = document.getElementById("clear_filters_button");
const totalTuitionCell = document.getElementById("total_tuition");
const totalPendingCell = document.getElementById("total_pending");
const totalOutstandingCell = document.getElementById("total_outstanding");
const loggedInEmail = document.getElementById("logged_in_email");
const currentUser = get_current_user();

if (currentUser != null) {
    loggedInEmail.textContent = currentUser.email;
}

/* paid is no balance left, pending is some paid with balance left and outstanding is nothing paid */
function getStatus(total, amountPaid) {
    if (amountPaid >= total) {
        return "paid";
    }
    else if (amountPaid > 0) {
        return "pending";
    }
    else {
        return "outstanding";
    }
}

function formatMoney(amount) {
    return "$" + amount.toLocaleString();
}

function formatDate(date) {
    if (date === "") {
        return "-";
    }
    else {
        return date;
    }
}

function getRecordList() {
    const records = get_table("finances");
    const list = [];

    for (let i = 0; i < records.length; i++) {
        const student = get_record("students", "id", records[i].student_id);

        if (student != null) {
            const item = {
                student: student,
                record: records[i],
                balance: records[i].tuition - records[i].amount_paid,
                status: getStatus(records[i].tuition, records[i].amount_paid)
            };

            list.push(item);
        }
    }

    return list;
}

function addCell(row, text) {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.appendChild(cell);

    return cell;
}

function renderRecords(items) {
    financeTableBody.innerHTML = "";

    if (items.length === 0) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");

        emptyCell.colSpan = 8;
        emptyCell.textContent = "No records found";

        emptyRow.appendChild(emptyCell);
        financeTableBody.appendChild(emptyRow);
    }
    else {
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const row = document.createElement("tr");

            addCell(row, item.student.id);
            addCell(row, item.student.first_name + " " + item.student.last_name);
            addCell(row, formatMoney(item.record.tuition));
            addCell(row, formatMoney(item.record.amount_paid));
            addCell(row, formatMoney(item.balance));
            addCell(row, formatDate(item.record.last_payment));

            const statusCell = addCell(row, "");
            statusCell.className = "payment_status";

            const tag = document.createElement("span");
            tag.className = "status_" + item.status;
            tag.textContent = item.status;
            statusCell.appendChild(tag);

            const actionCell = addCell(row, "");
            actionCell.className = "table_actions";

            const addButton = document.createElement("button");
            addButton.type = "button";

            const icon = document.createElement("span");
            icon.className = "material-icons";
            icon.title = "add charge";
            icon.textContent = "add";

            addButton.appendChild(icon);
            actionCell.appendChild(addButton);

            addButton.addEventListener("click", function () {
                addPayment(item);
            });

            financeTableBody.appendChild(row);
        }
    }
}

function applyFilters() {
    const text = searchInput.value.trim().toLowerCase();
    const everyone = getRecordList();
    const filtered = [];

    for (let i = 0; i < everyone.length; i++) {
        const item = everyone[i];
        const fullName = (item.student.first_name + " " + item.student.last_name).toLowerCase();
        const studentId = String(item.student.id).toLowerCase();

        if (fullName.includes(text) || studentId.includes(text)) {
            if (statusFilter.value === "" || item.status === statusFilter.value) {
                if (cohortFilter.value === "" || item.student.cohort === cohortFilter.value) {
                    if (formFilter.value === "" || item.student.form === formFilter.value) {
                        filtered.push(item);
                    }
                }
            }
        }
    }

    renderRecords(filtered);
    renderTotals(filtered);
}

function renderTotals(items) {
    let totalTuition = 0;
    let totalPaid = 0;
    let totalPending = 0;
    let totalOutstanding = 0;

    for (let i = 0; i < items.length; i++) {
        totalTuition = totalTuition + items[i].record.tuition;
        totalPaid = totalPaid + items[i].record.amount_paid;

        if (items[i].status === "pending") {
            totalPending = totalPending + items[i].balance;
        }
        else if (items[i].status === "outstanding") {
            totalOutstanding = totalOutstanding + items[i].balance;
        }
    }

    totalTuitionCell.textContent = formatMoney(totalTuition);
    totalPaidCell.textContent = formatMoney(totalPaid);
    totalPendingCell.textContent = formatMoney(totalPending);
    totalOutstandingCell.textContent = formatMoney(totalOutstanding);
}

searchInput.addEventListener("input", applyFilters);
statusFilter.addEventListener("change", applyFilters);
cohortFilter.addEventListener("change", applyFilters);
formFilter.addEventListener("change", applyFilters);

filterForm.addEventListener("submit", function (event) {
    event.preventDefault();
});

clearFiltersButton.addEventListener("click", function () {
    searchInput.value = "";
    statusFilter.value = "";
    cohortFilter.value = "";
    formFilter.value = "";

    applyFilters();
});

applyFilters();

function addPayment(item) {
    const answer = prompt("Enter amount (balance is " + formatMoney(item.balance) + "):");

    if (answer === null) {
        return;
    }

    const amount = Number(answer);

    if (answer.trim() === "" || isNaN(amount) || amount <= 0 || amount > item.balance) {
        alert("Invalid amount. Enter a number above 0 and not more than the balance.");
    }
    else {
        item.record.amount_paid = item.record.amount_paid + amount;
        item.record.last_payment = new Date().toISOString().slice(0, 10);

        update_record("finances", "student_id", item.student.id, item.record);

        applyFilters();
    }
}
