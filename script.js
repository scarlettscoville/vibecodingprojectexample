const courseRows = document.getElementById("courseRows");
const addCourseBtn = document.getElementById("addCourseBtn");
const calculateBtn = document.getElementById("calculateBtn");
const resultText = document.getElementById("resultText");

const gradePoints = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  "D-": 0.7,
  F: 0.0,
};

function createCourseRow() {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><input type="text" class="course-name" placeholder="Course name" aria-label="Course name" /></td>
    <td><input type="number" class="course-credits" min="0" step="0.5" value="3" aria-label="Course credits" /></td>
    <td><input type="text" class="course-grade" placeholder="A, B+, 92" aria-label="Course grade" /></td>
    <td><button type="button" class="remove-course" aria-label="Remove course">✕</button></td>
  `;

  const removeBtn = row.querySelector(".remove-course");
  removeBtn.addEventListener("click", () => row.remove());

  courseRows.appendChild(row);
}

function parseGrade(value) {
  if (!value) return null;

  const normalized = value.trim().toUpperCase();
  if (gradePoints.hasOwnProperty(normalized)) {
    return gradePoints[normalized];
  }

  const numeric = Number(normalized.replace("%", ""));
  if (!Number.isFinite(numeric)) {
    return null;
  }

  if (numeric >= 93) return 4.0;
  if (numeric >= 90) return 3.7;
  if (numeric >= 87) return 3.3;
  if (numeric >= 83) return 3.0;
  if (numeric >= 80) return 2.7;
  if (numeric >= 77) return 2.3;
  if (numeric >= 73) return 2.0;
  if (numeric >= 70) return 1.7;
  if (numeric >= 67) return 1.3;
  if (numeric >= 65) return 1.0;
  return 0.0;
}

function calculateGPA() {
  const rows = Array.from(courseRows.querySelectorAll("tr"));
  let totalCredits = 0;
  let totalPoints = 0;
  const errors = [];

  rows.forEach((row, index) => {
    const creditsInput = row.querySelector(".course-credits");
    const gradeInput = row.querySelector(".course-grade");
    const credits = Number(creditsInput.value);
    const points = parseGrade(gradeInput.value);

    if (!Number.isFinite(credits) || credits <= 0) {
      errors.push(`Course ${index + 1}: enter positive credits.`);
      return;
    }

    if (points === null) {
      errors.push(`Course ${index + 1}: enter a valid grade.`);
      return;
    }

    totalCredits += credits;
    totalPoints += points * credits;
  });

  if (errors.length > 0) {
    resultText.textContent = errors.join(" ");
    resultText.style.color = "#d32f2f";
    return;
  }

  if (totalCredits === 0) {
    resultText.textContent = "Add at least one course with positive credits.";
    resultText.style.color = "#d32f2f";
    return;
  }

  const gpa = totalPoints / totalCredits;
  resultText.textContent = `Your GPA is ${gpa.toFixed(2)} based on ${totalCredits.toFixed(1)} credits.`;
  resultText.style.color = "#1b2431";
}

addCourseBtn.addEventListener("click", createCourseRow);
calculateBtn.addEventListener("click", calculateGPA);

createCourseRow();
