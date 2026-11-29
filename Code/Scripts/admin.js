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

// These variables connect the JavaScript to the admin form and student table
const studentForm = document.getElementById("register_student_form");
const firstName = document.getElementById("first_name_admin");
const lastName = document.getElementById("last_name_admin");
const dateOfBirth = document.getElementById("student_dob_admin");
const guardianContact = document.getElementById("guardian_contact");
const formGrade = document.getElementById("form_grade");
const studentCohort = document.getElementById("student_cohort_admin");

const searchInput = document.getElementById("admin_student_search");
const cohortFilter = document.getElementById("admin_cohort_selection");
const formFilter = document.getElementById("admin_form_grade_selection");

const studentTableBody = document.querySelector(".student_table tbody");
const submitButton = studentForm.querySelector('button[type="submit"]');
const loggedInEmail = document.getElementById("logged_in_email");
const currentUser = get_current_user();

if (currentUser != null) {
    loggedInEmail.textContent = currentUser.email;
}
// This gets the current student records from localStorage
let students = get_table("students");

// This keeps track of which student is being edited
let editingStudentId = null;

// This function changes the saved form code into readable text
function getFormName(form) {
    return form.replace("form", "Form ");
}

// This function changes the cohort code into readable text
function getCohortName(cohort) {
    const cohorts = {
        sem1: "Sem 1 2026",
        sem2: "Sem 2 2026",
        sem3: "Sem 1 2025",
        sem4: "Sem 2 2025",
        sem5: "Sem 1 2024",
        sem6: "Sem 2 2024"
    };

    return cohorts[cohort];
}

// This function displays all student records in the admin table
function displayStudents(studentsToDisplay) {
    studentTableBody.innerHTML = "";

    if (studentsToDisplay.length === 0) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");

        emptyCell.colSpan = 8;
        emptyCell.textContent = "No records found";

        emptyRow.appendChild(emptyCell);
        studentTableBody.appendChild(emptyRow);
    }
    else {
    studentsToDisplay.forEach(function(student) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.first_name} ${student.last_name}</td>
            <td>${student.dob}</td>
            <td>${getFormName(student.form)}</td>
            <td>${getCohortName(student.cohort)}</td>
            <td>${student.guardian_contact}</td>
            <td class="table_actions">
                <button class="edit_student" data-id="${student.id}">
                    <span class="material-icons" title="edit">edit</span>
                </button>

                <button class="delete_student" data-id="${student.id}">
                    <span class="material-icons" title="delete">close</span>
                </button>
            </td>
        `;

        studentTableBody.appendChild(row);

    });
    }
}
// This shows the saved students when the admin page opens
displayStudents(students);

// This function adds a new student or updates an existing student
function addStudent(event) {
    event.preventDefault();

    if (
        firstName.value.trim() === "" ||
        lastName.value.trim() === "" ||
        dateOfBirth.value === "" ||
        guardianContact.value.trim() === "" ||
        formGrade.value === "" ||
        studentCohort.value === ""
    ) {
        alert("Please complete all student fields.");
        return;
    }

    // This checks that the student details are valid
if (firstName.value.trim().length < 2 || lastName.value.trim().length < 2) {
    alert("First name and last name must have at least 2 characters.");
    return;
}

const phoneNumber = guardianContact.value.replace(/\D/g, "");

if (phoneNumber.length !== 10) {
    alert("Guardian contact must contain 10 digits.");
    return;
}

if (new Date(dateOfBirth.value) > new Date()) {
    alert("Date of birth cannot be in the future.");
    return;
}

    const studentRecord = {
        id: editingStudentId || new_student_id(),
        first_name: firstName.value.trim(),
        last_name: lastName.value.trim(),
        dob: dateOfBirth.value,
        guardian_contact: guardianContact.value.trim(),
        form: formGrade.value,
        cohort: studentCohort.value
    };

    if (editingStudentId) {
        update_record("students", "id", editingStudentId, studentRecord);
        editingStudentId = null;
        submitButton.textContent = "Add Student";
    } else {
        add_record("students", studentRecord);
    }

    students = get_table("students");
    displayStudents(students);

    studentForm.reset();
}
// This runs addStudent when the admin submits the form
studentForm.addEventListener("submit", addStudent);

// This function handles the Edit and Delete buttons in the student table
function handleStudentTableClick(event) {
    const editButton = event.target.closest(".edit_student");
    const deleteButton = event.target.closest(".delete_student");

    if (editButton) {
        const studentId = editButton.dataset.id;
        const student = get_record("students", "id", studentId);

        firstName.value = student.first_name;
        lastName.value = student.last_name;
        dateOfBirth.value = student.dob;
        guardianContact.value = student.guardian_contact;
        formGrade.value = student.form;
        studentCohort.value = student.cohort;

        editingStudentId = student.id;
        submitButton.textContent = "Update Student";
    }

    if (deleteButton) {
        const studentId = deleteButton.dataset.id;

        delete_record("students", "id", studentId);

        students = get_table("students");
        displayStudents(students);
    }
}
// This listens for clicks on the student table
studentTableBody.addEventListener("click", handleStudentTableClick);

// This function filters students by search, cohort and form
function filterStudents() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCohort = cohortFilter.value;
    const selectedForm = formFilter.value;

    const filteredStudents = students.filter(function(student) {
        const fullName = (student.first_name + " " + student.last_name).toLowerCase();
        const studentId = String(student.id).toLowerCase();

        const matchesSearch =
            fullName.includes(searchText) ||
            studentId.includes(searchText);

        const matchesCohort =
            selectedCohort === "" || student.cohort === selectedCohort;

        const matchesForm =
            selectedForm === "" || student.form === selectedForm;

        return matchesSearch && matchesCohort && matchesForm;
    });

    displayStudents(filteredStudents);
}
// These run the filter when the admin searches or selects a filter
searchInput.addEventListener("input", filterStudents);
cohortFilter.addEventListener("change", filterStudents);
formFilter.addEventListener("change", filterStudents);