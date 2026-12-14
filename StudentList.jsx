export default function StudentList({ students, onDelete, onClear }) {
  return (
    <section className="card">
      <div className="list-header">
        <h2>Records ({students.length})</h2>
        <button className="danger" onClick={onClear} disabled={students.length === 0}>
          Clear all
        </button>
      </div>

      {students.length === 0 ? (
        <p>No records yet. Add a student above.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Student ID</th>
                <th>Course</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.id}</td>
                  <td>{s.course}</td>
                  <td>
                    <button className="danger" onClick={() => onDelete(s.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
