class Student {
#name;
#grade1;
#grade2;
#grade3;
#attendance;

constructor(name, grade1, grade2, grade3, attendance) {
this.name = name;
this.grade1 = grade1;
this.grade2 = grade2;
this.grade3 = grade3;
this.attendance = attendance;
}

#validateRange(value,fieldName){
    if (value==="" || value=== null ||value === undefined){
        throw new Error (`يرجي عدم ترك الحقل "${fieldName} فارغا.`);
    }

const num = Number(value);
if (Number.isNaN(num) || num < 0 || num > 100) {
  throw new Error(`قيمة "${fieldName}" يجب أن تكون رقماً بين 0 و 100.`);
}

return num;
}

set name(value) {
if (typeof value !== "string" || value.trim() === "") {
throw new Error("يرجى إدخال اسم الطالب بشكل صحيح.");
}
this.#name = value.trim();
}

get name() {
return this.#name;
}

set grade1(value) {
this.#grade1 = this.#validateRange(value, "درجة المادة الأولى");
}

get grade1() {
return this.#grade1;
}

set grade2(value) {
this.#grade2 = this.#validateRange(value, "درجة المادة الثانية");
}

get grade2() {
return this.#grade2;
}

set grade3(value) {
this.#grade3 = this.#validateRange(value, "درجة المادة الثالثة");
}

get grade3() {
return this.#grade3;
}

set attendance(value) {
this.#attendance = this.#validateRange(value, "نسبة الحضور");
}

get attendance() {
return this.#attendance;
}

getAverage() {
return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
}
}

const studentsList = [];

const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyCommitteeBtn = document.getElementById("mercyCommitteeBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");

function renderStudentsList() {
studentsListBox.innerHTML = studentsList
.map((student, index) => {
const avg = student.getAverage().toFixed(2);
return `<div class="student-item d-flex justify-content-between align-items-center">
 <div>
 <strong>${index + 1}. ${student.name}</strong>
<span class="text-muted small d-block"> الدرجات: ${student.grade1}، ${student.grade2}، ${student.grade3} | الحضور: ${student.attendance}% </span>
 </div> <span class="badge bg-secondary">المتوسط: ${avg}</span> </div>`;
})
.join("");
}

function clearInputs() {
studentNameInput.value = "";
grade1Input.value = "";
grade2Input.value = "";
grade3Input.value = "";
attendanceInput.value = "";
studentNameInput.focus();
}

addStudentBtn.onclick = function () {
errorBox.textContent = "";

try {
const newStudent = new Student(
studentNameInput.value,
grade1Input.value,
grade2Input.value,
grade3Input.value,
attendanceInput.value
);

studentsList.push(newStudent);
renderStudentsList();
clearInputs();
} catch (error) {
errorBox.textContent = error.message;
}
};

mercyCommitteeBtn.onclick = function () {
const strugglingStudents = studentsList.filter((student) => {
const avg = student.getAverage();
return avg >= 40 && avg <= 49;
});

const adjustedStudents = strugglingStudents.map((student) => ({
name: student.name,
newAverage: Math.min(100, student.getAverage() + 5)
}));

const count = adjustedStudents.length;
const totalAdjusted = adjustedStudents.reduce(
(sum, item) => sum + item.newAverage,
0
);
const overallAverage = count > 0 ? totalAdjusted / count : 0;

const namesHtml =
count > 0
? adjustedStudents
.map(
(student) => `<li class="list-group-item d-flex justify-content-between"> <span>${student.name}</span> <span class="fw-bold">${student.newAverage.toFixed(2)}</span> </li>`
)
.join("")
: `<li class="list-group-item text-muted">لا يوجد طلاب متعثرون ضمن الفئة (40 - 49).</li>`;

reportBox.innerHTML = `<p class="mb-1"><strong>عدد الطلاب المتعثرين:</strong> ${count}</p>`
 `<p class="mb-3"><strong>المتوسط العام بعد الرأفة:</strong> ${overallAverage.
    toFixed(2)}</p>`
     `<div class="fw-semibold mb-2">أسماء الطلاب المتعثرين:</div>`
      `<ul class="list-group"> ${namesHtml} </ul>`;
}