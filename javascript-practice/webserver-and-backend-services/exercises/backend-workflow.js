// A simplified example of backend service logic.
function findStudentById(id) {
    const students = [
        { id: 101, name: "Pradeep", department: "CSE" },
        { id: 102, name: "Anu", department: "IT" }
    ];

    return students.find(student => student.id === id);
}

const requestedId = 101;
const student = findStudentById(requestedId);

if (student) {
    console.log("Backend service found the student:");
    console.log(JSON.stringify(student, null, 2));
} else {
    console.log("Student not found.");
}
