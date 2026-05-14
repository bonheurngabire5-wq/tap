// Array to store student objects
let students = [];

// Function to calculate Grade based on marks
function calculateGrade(marks) {
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B';
    if (marks >= 60) return 'C';
    if (marks >= 50) return 'D';
    return 'F';
}

// Function to determine Pass/Fail status
function checkStatus(marks) {
    return marks >= 50 ? "Pass" : "Fail";
}

// Function to get average of numeric marks
function calculateAverage(mark1, mark2) {
    return (mark1 + mark2) / 2;
}

// Function to add student to the array
function addStudent() {
    // Collect data from HTML
    const nameInput = document.getElementById('studentName');
    const marksInput1 = document.getElementById('studentMarks1');
    const marksInput2 = document.getElementById('studentMarks2');

    const name = nameInput.value;
    const marks1 = parseFloat(marksInput1.value);
    const marks2 = parseFloat(marksInput2.value);

    // .trim() ensures " " is treated as an empty string
    if (
        name.trim() === "" ||
        isNaN(marks1) || marks1 < 0 || marks1 > 100 ||
        isNaN(marks2) || marks2 < 0 || marks2 > 100
    ) {
        alert("Please enter a valid Name and Marks (0-100) for both subjects.");
        return;
    }

    const average = calculateAverage(marks1, marks2);

    // Creating a Student Object
    const student = {
        name: name,
        average: average,
        grade: calculateGrade(average),
        status: checkStatus(average),
    };

    // Pushing object to Array
    students.push(student);

    // Clear inputs
    nameInput.value = "";
    marksInput1.value = "";
    marksInput2.value = "";

    // Update the display
    displayResults();
}

// Function to display results using a Loop
function displayResults() {
    const tableBody = document.getElementById('tableBody');
    if (!tableBody) return; // Safety check

    tableBody.innerHTML = ""; // Clear current table

    for (let i = 0; i < students.length; i++) {
        let student = students[i];
        let row = `<tr>
            <td>${student.name}</td>
            <td>${student.average.toFixed(2)}</td>
            <td>${student.grade}</td>
            <td class="${student.status.toLowerCase()}">${student.status}</td>
        </tr>`;
        tableBody.innerHTML += row;
    }
}