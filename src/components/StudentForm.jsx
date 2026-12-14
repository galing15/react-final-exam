import { useState } from "react";

const emptyForm = { name: "", id: "", course: "" };

export default function StudentForm({ students, onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const student = {
      name: form.name.trim(),
      id: form.id.trim(),
      course: form.course.trim(),
    };

    if (!student.name || !student.id || !student.course) {
      setError("Please fill in all fields.");
      return;
    }
    if (students.some((s) => s.id === student.id)) {
      setError("That Student ID already exists.");
      return;
    }

    onAdd(student);
    setForm(emptyForm);
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} />
      </label>
      <label>
        Student ID
        <input name="id" value={form.id} onChange={handleChange} />
      </label>
      <label>
        Course
        <input name="course" value={form.course} onChange={handleChange} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit">Add student</button>
    </form>
  );
}
