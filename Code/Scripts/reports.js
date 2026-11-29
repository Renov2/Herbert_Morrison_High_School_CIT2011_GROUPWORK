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

if (get_session() == null) {
    window.location.href = "login.html";
}

const filterForm = document.getElementById("student_filter_form");
const formFilter = document.getElementById("admin_form_selection");
const cohortFilter = document.getElementById("admin_cohort_selection");
const statusFilter = document.getElementById("admin_status_selection");
const searchInput = document.getElementById("admin_student_search");
const reportsTableBody = document.getElementById("reports_table_body");
const clearFiltersButton = document.getElementById("clear_filters_button");
const printReportButton = document.getElementById("print_report_button");
const loggedInEmail = document.getElementById("logged_in_email");
const currentUser = get_current_user();

if (currentUser != null) {
    loggedInEmail.textContent = currentUser.email;
}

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

function addCell(row, text) {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.appendChild(cell);

    return cell;
}

function getAverageGrade(record, subjects) {
    let total = 0;
    let count = 0;

    for (let i = 0; i < subjects.length; i++) {
        if (record != null && record[subjects[i].id] !== undefined) {
            total = total + record[subjects[i].id];
            count++;
        }
    }

    if (count === 0) {
        return null;
    }
    return total / count;
}

function getRecordList() {
    const records = get_table("finances");
    const subjects = get_table("subjects");
    const list = [];

    for (let i = 0; i < records.length; i++) {
        const student = get_record("students", "id", records[i].student_id);

        if (student != null) {
            const gradeRecord = get_record("grades", "student_id", student.id);

            const item = {
                student: student,
                record: records[i],
                balance: records[i].tuition - records[i].amount_paid,
                status: getStatus(records[i].tuition, records[i].amount_paid),
                average: getAverageGrade(gradeRecord, subjects)
            };
            list.push(item);
        }
    }
    return list;
}

function renderRecords(items) {
    reportsTableBody.innerHTML = "";

    if (items.length === 0) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");
        emptyCell.colSpan = 7;
        emptyCell.textContent = "No records found";
        emptyRow.appendChild(emptyCell);
        reportsTableBody.appendChild(emptyRow);
    }
    else {
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const row = document.createElement("tr");

            addCell(row, item.student.id);
            addCell(row, item.student.first_name + " " + item.student.last_name);
            addCell(row, item.student.form);
            addCell(row, item.student.cohort);

            if (item.average === null) {
                addCell(row, "-");
            }
            else {
                addCell(row, item.average.toFixed(1));
            }

            addCell(row, formatMoney(item.balance));

            const statusCell = addCell(row, "");
            statusCell.className = "payment_status";
            const tag = document.createElement("span");
            tag.className = "status_" + item.status;
            tag.textContent = item.status;
            statusCell.appendChild(tag);

            reportsTableBody.appendChild(row);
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

printReportButton.addEventListener("click", function () {
    window.print();

});



