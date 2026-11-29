/*
    Jahleel Roberts  - 2307549
    Toni-Ann Hepburn - 1901760
    Matthew Sullivan - 2307072
    Nicholas Rose    - 2405383

    Mon @6pm
    Web Programming UE1
    November 26, 2026
    Group Assignment
*/

// These variables connect JavaScript to the grades page
const searchInput = document.getElementById("admin_student_search");
const cohortFilter = document.getElementById("admin_cohort_selection");
const subjectFilter = document.getElementById("admin_subject_selection");
const gradeTableBody = document.getElementById("grade_table_body");
const saveGradesButton = document.getElementById("save_grades_button");
const loggedInEmail = document.getElementById("logged_in_email");
const currentUser = get_current_user();

if (currentUser != null) {
    loggedInEmail.textContent = currentUser.email;
}
// These get the current student and grade records
let students = get_table("students");
let grades = get_table("grades");
let subjects = get_table("subjects");

// This function adds the saved subjects to the subject dropdown
function fillSubjectDropdown() {
    for (let i = 0; i < subjects.length; i++) {
        const option = document.createElement("option");

        option.value = subjects[i].id;
        option.textContent = subjects[i].name;

        subjectFilter.appendChild(option);
    }
}

fillSubjectDropdown();
// This function calculates the student's average grade
function calculateAverage(gradeRecord) {
    if (gradeRecord == null) {
        return "-";
    }

    let total = 0;
    let count = 0;

    if (gradeRecord.math !== undefined) {
        total = total + gradeRecord.math;
        count++;
    }

    if (gradeRecord.sci !== undefined) {
        total = total + gradeRecord.sci;
        count++;
    }

    if (gradeRecord.eng !== undefined) {
        total = total + gradeRecord.eng;
        count++;
    }

    if (gradeRecord.soc !== undefined) {
        total = total + gradeRecord.soc;
        count++;
    }

    if (gradeRecord.cul !== undefined) {
        total = total + gradeRecord.cul;
        count++;
    }

    if (count === 0) {
        return "-";
    }

    return (total / count).toFixed(1);
}
// This function displays the students and their saved grades
function displayGrades(studentsToDisplay) {
    gradeTableBody.innerHTML = "";

    for (let i = 0; i < studentsToDisplay.length; i++) {
        const student = studentsToDisplay[i];
        const gradeRecord = get_record("grades", "student_id", student.id);

        let mathGrade = "";
        let scienceGrade = "";
        let englishGrade = "";
        let socialGrade = "";
        let culinaryGrade = "";

        if (gradeRecord != null) {
            if (gradeRecord.math !== undefined) {
                mathGrade = gradeRecord.math;
            }

            if (gradeRecord.sci !== undefined) {
                scienceGrade = gradeRecord.sci;
            }

            if (gradeRecord.eng !== undefined) {
                englishGrade = gradeRecord.eng;
            }

            if (gradeRecord.soc !== undefined) {
                socialGrade = gradeRecord.soc;
            }

            if (gradeRecord.cul !== undefined) {
                culinaryGrade = gradeRecord.cul;
            }
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.first_name} ${student.last_name}</td>

            <td data-subject="math">
                <div class="input_box">
                    <input type="text" inputmode="numeric"
                    data-student-id="${student.id}" data-subject="math"
                    value="${mathGrade}" placeholder="0 - 100">
                </div>
            </td>

            <td data-subject="sci">
                <div class="input_box">
                    <input type="text" inputmode="numeric"
                    data-student-id="${student.id}" data-subject="sci"
                    value="${scienceGrade}" placeholder="0 - 100">
                </div>
            </td>

            <td data-subject="eng">
                <div class="input_box">
                    <input type="text" inputmode="numeric"
                    data-student-id="${student.id}" data-subject="eng"
                    value="${englishGrade}" placeholder="0 - 100">
                </div>
            </td>

            <td data-subject="soc">
                <div class="input_box">
                    <input type="text" inputmode="numeric"
                    data-student-id="${student.id}" data-subject="soc"
                    value="${socialGrade}" placeholder="0 - 100">
                </div>
            </td>

            <td data-subject="cul">
                <div class="input_box">
                    <input type="text" inputmode="numeric"
                    data-student-id="${student.id}" data-subject="cul"
                    value="${culinaryGrade}" placeholder="0 - 100">
                </div>
            </td>

            <td>${calculateAverage(gradeRecord)}</td>
        `;

        gradeTableBody.appendChild(row);
    }
}
// This shows the student grades when the page opens
displayGrades(students);

// This function validates and saves the grades entered by the administrator
function saveGrades() {
    const gradeInputs = gradeTableBody.querySelectorAll("input");

    // Check that every entered grade is between 0 and 100
    for (let i = 0; i < gradeInputs.length; i++) {
        const text = gradeInputs[i].value.trim();

        if (text === "") {
            continue;
        }

        const grade = Number(text);

        if (isNaN(grade) || grade < 0 || grade > 100) {
            alert("Grades must be numbers from 0 to 100.");
            return;
        }
    }

    // Save each grade in the shared grades table
    for (let i = 0; i < gradeInputs.length; i++) {
    const text = gradeInputs[i].value.trim();
    const studentId = gradeInputs[i].dataset.studentId;
    const subject = gradeInputs[i].dataset.subject;

    const gradeRecord = get_record("grades", "student_id", studentId);

    // If the box is empty, remove the saved grade
    if (text === "") {
        if (gradeRecord != null && gradeRecord[subject] !== undefined) {
            delete gradeRecord[subject];

            if (Object.keys(gradeRecord).length === 1) {
                delete_record("grades", "student_id", studentId);
            }
            else {
                update_record("grades", "student_id", studentId, gradeRecord);
            }
        }

        continue;
    }

    const grade = Number(text);

    if (gradeRecord != null) {
        gradeRecord[subject] = grade;
        update_record("grades", "student_id", studentId, gradeRecord);
    }
    else {
        const newGradeRecord = {
            student_id: studentId
        };

        newGradeRecord[subject] = grade;
        add_record("grades", newGradeRecord);
    }
}

    grades = get_table("grades");
    filterGrades();

    alert("Grades saved successfully.");
}
// This runs saveGrades when the administrator clicks Save Grades
saveGradesButton.addEventListener("click", saveGrades);

// This function filters students by search and cohort
function filterGrades() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCohort = cohortFilter.value;

    const filteredStudents = students.filter(function(student) {
        const fullName = (student.first_name + " " + student.last_name).toLowerCase();
        const studentId = String(student.id).toLowerCase();

        const matchesSearch =
            fullName.includes(searchText) ||
            studentId.includes(searchText);

        const matchesCohort =
            selectedCohort === "" ||
            student.cohort === selectedCohort;

        return matchesSearch && matchesCohort;
    });

    displayGrades(filteredStudents);
    filterSubjectColumns();
}
// This function shows only the subject selected by the administrator
function filterSubjectColumns() {
    const selectedSubject = subjectFilter.value;

    const subjectHeadings = document.querySelectorAll("th[data-subject]");
    const subjectCells = document.querySelectorAll("td[data-subject]");

    for (let i = 0; i < subjectHeadings.length; i++) {
        if (
            selectedSubject === "" ||
            subjectHeadings[i].dataset.subject === selectedSubject
        ) {
            subjectHeadings[i].style.display = "";
        }
        else {
            subjectHeadings[i].style.display = "none";
        }
    }

    for (let i = 0; i < subjectCells.length; i++) {
        if (
            selectedSubject === "" ||
            subjectCells[i].dataset.subject === selectedSubject
        ) {
            subjectCells[i].style.display = "";
        }
        else {
            subjectCells[i].style.display = "none";
        }
    }
}

// This runs the filter while the administrator types
searchInput.addEventListener("input", filterGrades);
// This runs the filter when the administrator changes the cohort
cohortFilter.addEventListener("change", filterGrades);
// This runs the subject filter when the administrator changes the subject
subjectFilter.addEventListener("change", filterSubjectColumns);