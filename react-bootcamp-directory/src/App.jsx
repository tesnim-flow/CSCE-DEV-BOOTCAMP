import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students] = useState([
    {
      id: "BT001",
      name: "Tesnim Abdulmelik",
      email: "tesnim@example.com",
      course: "Full Stack Development",
      avatar: "TA",
      color: "purple",
    },
    {
      id: "BT002",
      name: "Elham Mohammed",
      email: "elham@example.com",
      course: "Competitive Programming",
      avatar: "EM",
      color: "pink",
    },
    {
      id: "BT003",
      name: "Sebirn Abdu",
      email: "sebirn@example.com",
      course: "Artificial Intelligence",
      avatar: "SA",
      color: "blue",
    },
    {
      id: "BT004",
      name: "Hana Ahmed",
      email: "hana@example.com",
      course: "Full Stack Development",
      avatar: "HA",
      color: "orange",
    },
    {
      id: "BT005",
      name: "Samuel Bekele",
      email: "samuel@example.com",
      course: "Artificial Intelligence",
      avatar: "SB",
      color: "green",
    },
    {
      id: "BT006",
      name: "Mekdes Tadesse",
      email: "mekdes@example.com",
      course: "Competitive Programming",
      avatar: "MT",
      color: "pink",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Header totalStudents={students.length} />

      <main className="main-container">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">WELCOME TO BOOTCAMP HUB</p>
            <h1>Student Directory<span>.</span></h1>
            <p className="welcome-description">
              Discover, connect, and explore our bootcamp community.
            </p>
          </div>

          <div className="total-box">
            <span>TOTAL STUDENTS</span>
            <strong>{students.length}</strong>
            <small>Registered learners</small>
          </div>
        </section>

        <section className="directory-section">
          <div className="section-heading">
            <div>
              <h2>Our Students</h2>
              <p>Meet the people building the future.</p>
            </div>
            <span className="result-count">
              {filteredStudents.length} Students
            </span>
          </div>

          <SearchBar search={search} setSearch={setSearch} />

          <StudentList students={filteredStudents} />
        </section>
      </main>

      <footer>
        <p>© 2026 BootcampHub. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;