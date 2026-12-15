
const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" }
];

// 1. Calculate student grade
const calculateGrade = (score) => {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "F";
};

// 2. Filter students by minimum score
const filterStudents = (students, minScore) => {
  return students.filter(student => student.score >= minScore);
};

// 3. Calculate average score
const averageScore = (students) => {
  if (students.length === 0) return 0;

  const total = students.reduce((sum, student) => sum + student.score, 0);

  return Number((total / students.length).toFixed(2));
};

// 4. Search students by name
const searchByName = (students, query) => {
  return students.filter(student =>
    student.name.toLowerCase().includes(query.toLowerCase())
  );
};

// 5. Get student summary
const getSummary = (students) => {
  if (students.length === 0) {
    return { total: 0, average: 0, highest: 0, lowest: 0 };
  }

  const scores = students.map(student => student.score);

  return {
    total: students.length,
    average: averageScore(students),
    highest: Math.max(...scores),
    lowest: Math.min(...scores)
  };
};

// 6. Stretch goal: Calculate pass rate
const passRate = (students) => {
  if (students.length === 0) return 0;

  const passed = students.filter(student => student.score >= 70).length;

  return Number(((passed / students.length) * 100).toFixed(2));
};

// TESTING ALL FUNCTIONS

console.log("1. Grade of 85:", calculateGrade(85));

console.log("2. Students scoring at least 80:", filterStudents(students, 80));

console.log("3. Average score:", averageScore(students));

console.log("4. Search for 'sam':", searchByName(students, "sam"));

console.log("5. Student summary:", getSummary(students));

console.log("6. Pass rate:", passRate(students));
