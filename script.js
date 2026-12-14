
let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

let attendance = JSON.parse(
    localStorage.getItem("attendance") || "{}"
);

const dateInput = document.getElementById("date");

dateInput.value = new Date().toISOString().slice(0, 10);

function saveData() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );
}

document.getElementById("studentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();

    if (students.some(s =>
        s.roll.toLowerCase() === roll.toLowerCase()
    )) {
        alert("Roll number already exists!");
        return;
    }

    students.push({
        name: name,
        roll: roll
    });

    saveData();

    this.reset();

    displayStudents();
});

function markAttendance(roll, status) {

    let date = dateInput.value;

    if (!date) {
        alert("Please select a date");
        return;
    }

    if (!attendance[date]) {
        attendance[date] = {};
    }

    attendance[date][roll] = status;

    saveData();

    displayStudents();
}

function deleteStudent(roll) {

    if (!confirm("Delete this student?")) {
        return;
    }

    students = students.filter(
        student => student.roll !== roll
    );

    Object.values(attendance).forEach(day => {
        delete day[roll];
    });

    saveData();

    displayStudents();
}

function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    let date = dateInput.value;

    let presentCount = 0;
    let absentCount = 0;

    students.forEach(student => {

        let status =
            attendance[date]?.[student.roll] || "Not Marked";

        if (status === "Present") {
            presentCount++;
        }

        if (status === "Absent") {
            absentCount++;
        }

        let row = document.createElement("tr");

        let rollCell = document.createElement("td");
        rollCell.textContent = student.roll;

        let nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        let statusCell = document.createElement("td");
        statusCell.textContent = status;

        let actionCell = document.createElement("td");

        let presentButton = document.createElement("button");
        presentButton.textContent = "Present";
        presentButton.className = "present";
        presentButton.onclick = () =>
            markAttendance(student.roll, "Present");

        let absentButton = document.createElement("button");
        absentButton.textContent = "Absent";
        absentButton.className = "absent";
        absentButton.onclick = () =>
            markAttendance(student.roll, "Absent");

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete";
        deleteButton.onclick = () =>
            deleteStudent(student.roll);

        actionCell.append(
            presentButton,
            absentButton,
            deleteButton
        );

        row.append(
            rollCell,
            nameCell,
            statusCell,
            actionCell
        );

        list.appendChild(row);
    });

    document.getElementById("total").textContent =
        students.length;

    document.getElementById("present").textContent =
        presentCount;

    document.getElementById("absent").textContent =
        absentCount;
}

dateInput.addEventListener("change", displayStudents);

displayStudents();
