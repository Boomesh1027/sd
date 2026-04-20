import React, { useState } from "react";
import "./App.css";

const studentsData = [
  { id: 1, name: "Nalasivam", course: "CSE", year: "3rd Year" },
  { id: 2, name: "Boomes", course: "ECE", year: "2nd Year" },
  { id: 3, name: "Hari", course: "IT", year: "4th Year" },
  { id: 4, name: "Sanjai", course: "MECH", year: "3rd Year" }
];

function App() {
  const [page, setPage] = useState("home");
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("students")}>Students</button>
      </nav>

      <div className="container">

        {page === "home" && (
          <>
            <h1>Student Dashboard</h1>
            <p>Welcome to the app</p>
          </>
        )}

        {page === "students" && !selectedStudent && (
          <>
            <h2>Students List</h2>
            {studentsData.map((s) => (
              <div key={s.id} className="card">
                <h3>{s.name}</h3>
                <p>{s.course}</p>
                <button onClick={() => setSelectedStudent(s)}>
                  View
                </button>
              </div>
            ))}
          </>
        )}

        {selectedStudent && (
          <div className="details">
            <h2>Details</h2>
            <p>Name: {selectedStudent.name}</p>
            <p>Course: {selectedStudent.course}</p>
            <p>Year: {selectedStudent.year}</p>

            <button onClick={() => setSelectedStudent(null)}>
              Back
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;