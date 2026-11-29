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

const teacherForm = document.getElementById("register_student_form");
const formSelect = document.getElementById("form_grade");
const subjectSelect = document.getElementById("teacher_subject_selection");
const cohortSelect = document.getElementById("teacher_cohort_selection");
const subjectHeading = document.getElementById("subject_heading");
const gradeTableBody = document.getElementById("grade_table_body");
const saveButton = document.getElementById("teacher_save_grades");
const reportOutput = document.getElementById("report_card_output");
const messageText = document.getElementById("teacher_message");
const loggedInEmail = document.getElementById("logged_in_email");
const currentUser = get_current_user();

if (currentUser != null) {
    loggedInEmail.textContent = currentUser.email;
}

formSelect.disabled = true;
cohortSelect.disabled = true;


// Function to give a letter grade for the percentages
function getLetterGrade(percentage) {
    if (percentage >= 80) {
        return "A";
    }
    else if (percentage >= 70) {
        return "B";
    }
    else if (percentage >= 60) {
        return "C";
    }
    else if (percentage >= 50) {
        return "D";
    }
    else {
        return "F";
    }
}

function fillSubjectDropdown() {
    const subjects = currentUser.subjects;

    for (let i = 0; i < subjects.length; i++) {
        const subject = get_record("subjects", "id", subjects[i]);

        if (subject != null) {
            const option = document.createElement("option");
            option.value = subject.id;
            option.textContent = subject.name;
            subjectSelect.appendChild(option);
        }
    }
}

fillSubjectDropdown();

subjectSelect.addEventListener("change", function () {
    if (subjectSelect.value !== "") {
        formSelect.disabled = false;
        cohortSelect.disabled = false;
    }
    else {
        formSelect.disabled = true;
        cohortSelect.disabled = true;
        gradeTableBody.innerHTML = "";
    }
});

function showStudents() {
    if (subjectSelect.value === "") {
        messageText.textContent = "Please select a subject";
        return;
    }

    gradeTableBody.innerHTML = "";

    const allStudents = get_table("students");
    const matches = [];
    const subjectName = subjectSelect.options[subjectSelect.selectedIndex].text;

    subjectHeading.textContent = subjectName;

    for (let i = 0; i < allStudents.length; i++) {
        const student = allStudents[i];

        if ((formSelect.value === "" || student.form === formSelect.value) &&
            (cohortSelect.value === "" || student.cohort === cohortSelect.value)) {
            matches.push(student);
        }
    }

    if (matches.length === 0) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");

        emptyCell.colSpan = 5;
        emptyCell.textContent = "No students found";

        emptyRow.appendChild(emptyCell);
        gradeTableBody.appendChild(emptyRow);
        return;
    }

    for (let i = 0; i < matches.length; i++) {
        const student = matches[i];
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = student.id;
        row.appendChild(idCell);

        const nameCell = document.createElement("td");
        nameCell.textContent = student.first_name + " " + student.last_name;
        row.appendChild(nameCell);

        const gradeRecord = get_record("grades", "student_id", student.id);

        const gradeCell = document.createElement("td");
        const box = document.createElement("div");
        const gradeInput = document.createElement("input");

        box.className = "input_box";
        gradeInput.type = "text";
        gradeInput.inputMode = "numeric";
        gradeInput.dataset.studentId = student.id;

        if (gradeRecord != null) {
            if (gradeRecord[subjectSelect.value] !== undefined) {
                gradeInput.value = gradeRecord[subjectSelect.value];
            }
        }

        box.appendChild(gradeInput);
        gradeCell.appendChild(box);
        row.appendChild(gradeCell);

        const letterCell = document.createElement("td");

        if (gradeInput.value !== "") {
            letterCell.textContent = getLetterGrade(Number(gradeInput.value));
        }
        else {
            letterCell.textContent = "-";
        }

        row.appendChild(letterCell);

        const actionCell = document.createElement("td");
        actionCell.className = "table_actions";

        const reportButton = document.createElement("button");
        reportButton.type = "button";

        const reportIcon = document.createElement("span");
        reportIcon.className = "material-icons";
        reportIcon.title = "print label";
        reportIcon.textContent = "print";

        reportButton.appendChild(reportIcon);
        actionCell.appendChild(reportButton);
        row.appendChild(actionCell);

        reportButton.addEventListener("click", function () {
            showReportCard(student.id);
        });

        gradeInput.addEventListener("input", function () {
            const value = Number(gradeInput.value);

            if (gradeInput.value.trim() === "" || isNaN(value) || value < 0 || value > 100) {
                letterCell.textContent = "-";
            }
            else {
                letterCell.textContent = getLetterGrade(value);
            }
        });

        gradeTableBody.appendChild(row);
    }
}

teacherForm.addEventListener("submit", function (event) {
    event.preventDefault();
    showStudents();
});


function saveGrades() {
    messageText.textContent = "";

    const boxes = gradeTableBody.querySelectorAll("input");

    if (boxes.length === 0) {
        messageText.textContent = "No grades to save.";
        return;
    }

    for (let i = 0; i < boxes.length; i++) {
        const value = Number(boxes[i].value);

        if (boxes[i].value.trim() === "") {
            continue;
        }

        if (isNaN(value) || value < 0 || value > 100) {
            messageText.textContent = "Invalid grade for student " + boxes[i].dataset.studentId + ". Use 0 to 100.";
            return;
        }
    }

    for (let i = 0; i < boxes.length; i++) {
        const text = boxes[i].value.trim();

        if (text === "") {
            continue;
        }

        const id = boxes[i].dataset.studentId;
        const record = get_record("grades", "student_id", id);

        if (record != null) {
            record[subjectSelect.value] = Number(text);
            update_record("grades", "student_id", id, record);
        }
        else {
            const newRecord = {
                student_id: id
            };

            newRecord[subjectSelect.value] = Number(text);
            add_record("grades", newRecord);
        }
    }

    messageText.textContent = "Grades saved.";
}

saveButton.addEventListener("click", saveGrades);

function showReportCard(studentId) {
    const student = get_record("students", "id", studentId);
    const record = get_record("grades", "student_id", studentId);
    const subjects = get_table("subjects");

    reportOutput.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = student.first_name + " " + student.last_name + " (ID " + student.id + ")";
    reportOutput.appendChild(title);

    const table = document.createElement("table");
    table.className = "student_table";

    const headerRow = document.createElement("tr");
    const headings = ["Subject", "Grade", "Letter Grade"];

    for (let i = 0; i < headings.length; i++) {
        const th = document.createElement("th");
        th.textContent = headings[i];
        headerRow.appendChild(th);
    }

    table.appendChild(headerRow);

    let total = 0;
    let count = 0;

    for (let i = 0; i < subjects.length; i++) {
        const subject = subjects[i];
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = subject.name;
        row.appendChild(nameCell);

        const gradeCell = document.createElement("td");
        const letterCell = document.createElement("td");

        if (record != null && record[subject.id] !== undefined) {
            gradeCell.textContent = record[subject.id];
            letterCell.textContent = getLetterGrade(record[subject.id]);

            total = total + record[subject.id];
            count = count + 1;
        }
        else {
            gradeCell.textContent = "-";
            letterCell.textContent = "-";
        }

        row.appendChild(gradeCell);
        row.appendChild(letterCell);
        table.appendChild(row);
    }

    reportOutput.appendChild(table);

    const summary = document.createElement("p");

    if (count === 0) {
        summary.textContent = "No grades recorded.";
    }
    else {
        const average = total / count;
        summary.textContent = "Average: " + average.toFixed(1) + " (" + getLetterGrade(average) + ")";
    }

    reportOutput.appendChild(summary);

    const printButton = document.createElement("button");
    printButton.type = "button";
    printButton.textContent = "Print";

    printButton.addEventListener("click", function () {
        window.print();
    });

    reportOutput.appendChild(printButton);
    reportOutput.scrollIntoView();
}
