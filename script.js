// Array of students
let students = [
    "Manaswini",
    "Rahul",
    "Priya",
    "Kiran",
    "Anjali"
];

let studentList = document.getElementById("studentList");

// Display student list using loop
for (let i = 0; i < students.length; i++) {

    studentList.innerHTML += `
        <div class="student">
            <span>${students[i]}</span>

            <select id="attendance${i}">
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
            </select>
        </div>
    `;
}

// Display attendance
function showAttendance() {

    let result = "<h2>Attendance List</h2>";

    for (let i = 0; i < students.length; i++) {

        let status = document.getElementById("attendance" + i).value;

        if (status === "Present") {
            result += `<p class="present">${students[i]} - Present</p>`;
        } else {
            result += `<p class="absent">${students[i]} - Absent</p>`;
        }
    }

    document.getElementById("result").innerHTML = result;
}