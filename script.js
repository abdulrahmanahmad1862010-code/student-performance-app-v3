const PASS_MARK = 50;
const MIN_SCORE = 0;
const MAX_SCORE = 100;

let students = [];
let nextId = 1;

const tableBody = document.getElementById("tableBody");
const addBtn = document.getElementById("addBtn");
const studentName = document.getElementById("studentName");
const scoreInput = document.getElementById("score");

const editForm = document.getElementById("editForm");
const editId = document.getElementById("editId");
const editName = document.getElementById("editName");
const editScore = document.getElementById("editScore");
const saveEditBtn = document.getElementById("saveEditBtn");
const cancelBtn = document.getElementById("cancelEditBtn");
const editError = document.getElementById("editError");

function saveTolocalStorage() {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("nextStudentId", nextId)
}

function loadFromLocalStorage() {
 const data = localStorage.getItem("students");
 if(data) {
    students = JSON.parse(data);
 }
 const savedNextId = localStorage.getItem("nextStudentId");
 if (savedNextId) {
    nextId = Number(savedNextId);
 }
 renderTable();  
}

function getStatus(score) {
    return score >= PASS_MARK ? "PASS" : "FAIL";
}

function renderTable() {
    tableBody.innerHTML = "";
    students.forEach(student => {
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.score}</td>
        <td>${student.status}</td>
        <td class="actions">
        <button onclick="startEdit(${student.id})">Edit</button>
        <button onclick="deleteStudent(${student.id})">Delete</button>
        </td>
        `;
        tableBody.appendChild(row);
    });
}
function addStudent() {
    const name = studentName.value.trim();
    const score = Number(scoreInput.value);
    if (name === ""|| isNaN(score) || score < MIN_SCORE || score > MAX_SCORE) {
        alert("Please enter a valid name and score between 0 and 100.");
        return;
    }
    const student = {
        id: nextId++,
        name,
        score,
        status: getStatus(score)
    };
    students.push(student);
    saveTolocalStorage();
    renderTable();
    studentName.value = "";
    scoreInput.value = "";
}

function deleteStudent(id) {
    console.log("Delete clicked", id);
    console.log("students id:", id);
    if (!confirm("Are you sure you want to delete this student?")) return;
    students = students.filter(s => s.id !== Number(id));
    console.log(students);
    console.log("filtered students:", students);
    saveTolocalStorage();
    renderTable();
}

function startEdit(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;
    editId.value = student.id;
    editName.value = student.name;
    editScore.value = student.score;
    editError.textContent = "";
    editForm.style.display = "block";
    editName.focus();
}

function saveEdit() {
    const id = Number(editId.value);
    const name = editName.value.trim();
    const score = Number(editScore.value);
    if (name === "" || isNaN(score) || score < MIN_SCORE || score > MAX_SCORE) {
        editError.textContent = "Name cannot be empty. Score must be between 0 and 100.";
        return;
    }
    const student = students.find(s => s.id === id);
    if (!student) return;
    student.name = name;
    student.score = score;
    student.status = getStatus(score);
    saveTolocalStorage();
    renderTable();
    cancelEdit();
}

function cancelEdit() {
    editForm.style.display = "none";
    editError.textContent = "";
}

addBtn.addEventListener("click", addStudent);
saveEditBtn.addEventListener("click", saveEdit);
cancelBtn.addEventListener("click", cancelEdit);

studentName.addEventListener("keypress", e => {
    if (e.key === "Enter") addStudent();
});
scoreInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addStudent();
});

document.addEventListener("DOMContentLoaded", () => {
    loadFromLocalStorage();
});