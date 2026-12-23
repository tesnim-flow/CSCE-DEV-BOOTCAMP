function Header({ totalStudents }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">B</div>
        <div>
          <h2>Bootcamp<span>Hub</span></h2>
          <p>STUDENT DIRECTORY</p>
        </div>
      </div>

      <div className="header-right">
        <span className="status-dot"></span>
        <span>{totalStudents} learners</span>
        <div className="header-avatar">T</div>
      </div>
    </header>
  );
}

export default Header;