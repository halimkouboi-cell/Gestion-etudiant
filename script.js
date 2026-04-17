let students = JSON.parse(localStorage.getItem("students")) || [];

function display() {
    let table = document.getElementById("table");
    table.innerHTML = "";

    students.forEach((s, index) => {
        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.class}</td>
            <td>${s.grade}/20</td>
            <td>
                <button class="edit" onclick="editStudent(${index})">Edit</button>
                <button class="delete" onclick="deleteStudent(${index})">X</button>
            </td>
        </tr>
        `;
    });

    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    let name = document.getElementById("name").value;
    let className = document.getElementById("class").value;
    let grade = document.getElementById("grade").value;

    if (name === "" || className === "" || grade === "") return;

    students.push({
        name: name,
        class: className,
        grade: grade
    });

    display();

    document.getElementById("name").value = "";
    document.getElementById("class").value = "";
    document.getElementById("grade").value = "";
}

function deleteStudent(index) {
    students.splice(index, 1);
    display();
}

function editStudent(index) {
    let newName = prompt("Nouveau nom :", students[index].name);
    let newClass = prompt("Nouvelle classe :", students[index].class);
    let newGrade = prompt("Nouvelle note :", students[index].grade);

    if (newName) students[index].name = newName;
    if (newClass) students[index].class = newClass;
    if (newGrade) students[index].grade = newGrade;

    display();
}

function searchStudent() {
    let value = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {
        row.style.display =
            row.innerText.toLowerCase().includes(value)
                ? ""
                : "none";
    });
}

display();