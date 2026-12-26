
// Student Data Analysis

const students = [
    { name: "Arun", marks: 95, department: "CSE" },
    { name: "Bala", marks: 82, department: "IT" },
    { name: "Charan", marks: 91, department: "CSE" },
    { name: "Deepa", marks: 76, department: "ECE" },
    { name: "Eswar", marks: 88, department: "IT" },
    { name: "Farah", marks: 67, department: "ECE" }
];

// 1. MAP - Extract student names
const studentNames = students.map(student => student.name);

console.log("Student Names:", studentNames);

// 2. FILTER - Find toppers (marks >= 90)
const toppers = students.filter(student => student.marks >= 90);

console.log("Toppers:", toppers);

// 3. REDUCE - Calculate class average
const totalMarks = students.reduce(
    (total, student) => total + student.marks, 0
);

const average = totalMarks / students.length;

console.log("Class Average:", average);

// 4. SORT - Arrange students by marks
const sortedStudents = [...students].sort(
    (a, b) => b.marks - a.marks
);

console.log("Rank List:", sortedStudents);

// 5. DEPARTMENT-WISE STUDENT LIST
const departments = students.reduce((groups, student) => {
    if (!groups[student.department]) {
        groups[student.department] = [];
    }

    groups[student.department].push(student);

    return groups;
}, {});

console.log("Department-wise Students:", departments);
