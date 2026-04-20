// Q10 - Combine everything to summarize students with name, score and grade
const gradeScore = (score) => {
  if (score >= 70) return "A";
  else if (score >= 60) return "B";
  else if (score >= 50) return "C";
  else if (score >= 40) return "D";
  else return "F";
};

const summarizeStudent = (students) => {
  return students.map(student =>
    `${student.name} scored ${student.score} — Grade: ${gradeScore(student.score)}`
  );
};

const students = [
  { name: "Amara", score: 88 },
  { name: "Kwame", score: 65 },
  { name: "Esi", score: 42 },
  { name: "Rabiu", score: 95 }
];

console.log(summarizeStudent(students));