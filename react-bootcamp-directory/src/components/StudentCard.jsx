function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="card-top">
        <div className={`student-avatar ${student.color}`}>
          {student.avatar}
        </div>
        <span className="active-badge">● Active</span>
      </div>

      <div className="student-info">
        <h3>{student.name}</h3>
        <p className="student-email">{student.email}</p>
      </div>

      <div className="student-details">
        <div>
          <span>COURSE</span>
          <strong>{student.course}</strong>
        </div>
        <div>
          <span>STUDENT ID</span>
          <strong>{student.id}</strong>
        </div>
      </div>

      <div className="card-footer">
        <span>Bootcamp Student</span>
        <span className="arrow">↗</span>
      </div>
    </article>
  );
}

export default StudentCard;