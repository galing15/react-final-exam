import { useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

export default function App() {
  const [students, setStudents] = useState([]);

  function addStudent(student) {
    setStudents([...students, student]);
  }

  function deleteStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  function clearStudents() {
    if (window.confirm("Clear all student records?")) {
      setStudents([]);
    }
  }

  return (
    <main className="container">
      <h1>Student Information</h1>
      <StudentForm students={students} onAdd={addStudent} />
      <StudentList students={students} onDelete={deleteStudent} onClear={clearStudents} />
    </main>
  );
}
