/*
ERROR IDENTIFICATION:

Error 1 (grade.html, Line 9):
Missing return in onsubmit. Corrected to return checkMark().

Error 2 (grade.html, Line 17):
Wrong function name showtable(). Corrected to showTable().

Error 3 (grade.js, Line 5):
Used assignment operator = instead of comparison ===.

Error 4 (grade.js, Line 9):
isNan() is incorrect. Corrected to isNaN().

Error 5 (grade.js, Line 14):
Used && instead of || for mark validation.

Error 6 (grade.js, Line 28):
getElementByID() has incorrect capitalization.

Error 7 (grade.js, Line 30):
style.colour is incorrect. Corrected to style.color.

Error 8 (grade.js, Line 38):
Loop starts at 1 instead of 0, skipping grade A.

Error 9 (grade.js, Line 42):
innerHtml is incorrect. Corrected to innerHTML.

Error 10:
Form submission refreshed the page.
Corrected by returning false after displaying the result.
*/


/* Function 1: Check Student Mark */
function checkMark() {

    let name = document.forms["gradeForm"]["name"].value;

    let mark = document.forms["gradeForm"]["mark"].value;

    // Check empty name
    if (name.trim() === "") {

        alert("Name must be filled out.");
        return false;
    }

    // Check empty mark
    if (mark.trim() === "") {

        alert("Mark field cannot be empty.");
        return false;
    }

    // Check non-numeric mark
    if (isNaN(mark)) {

        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = Number(mark);

    // Check mark range
    if (mark < 0 || mark > 100) {

        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine student grade
    let grade;

    if (mark >= 80) {

        grade = "A";

    } else if (mark >= 65) {

        grade = "B";

    } else if (mark >= 50) {

        grade = "C";

    } else {

        grade = "F";
    }

    // Display result
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;

    // Change result colour according to grade
    if (grade === "A" || grade === "B") {

        document.getElementById("result").style.color = "green";

    } else if (grade === "C") {

        document.getElementById("result").style.color = "orange";

    } else {

        document.getElementById("result").style.color = "red";
    }

    // Display checking date and time
    document.getElementById("checkTime").innerHTML =
        "Checked on: " + new Date();

    // Prevent page refresh
    return false;
}


/* Function 2: Show Grade Table */
function showTable() {

    let grades = ["A", "B", "C", "F"];

    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";

    // Create table heading
    tableHTML +=
        "<tr><th>Grade</th><th>Mark Range</th></tr>";

    // Loop through all grades
    for (let i = 0; i < grades.length; i++) {

        tableHTML +=
            "<tr><td>" + grades[i] +
            "</td><td>" + ranges[i] +
            "</td></tr>";
    }

    tableHTML += "</table>";

    // Display table
    document.getElementById("tableContainer").innerHTML =
        tableHTML;
}


/* Function 3: Generate Random Mark */
function randomMark() {

    let random = Math.floor(Math.random() * 101);

    document.getElementById("mark").value = random;
}
