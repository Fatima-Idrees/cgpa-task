import React, { useState } from "react";
import SemesterCard from "./components/SemesterCard";
import ResultDisplay from "./components/ResultDisplay";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [semesters, setSemesters] = useState([]);

  const addSemester = () => {
    setSemesters([...semesters, { id: semesters.length + 1, courses: [] }]);
  };

  const removeSemester = (id) => {
    const updated = semesters.filter((s) => s.id !== id);
    setSemesters(updated);
  };

  const updateSemester = (id, courses) => {
    const updated = semesters.map((s) =>
      s.id === id ? { ...s, courses } : s
    );
    setSemesters(updated);
  };

  // ✅ Calculate overall CGPA
  const calculateOverallCGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;

    const gradePoints = {
      "A+": 4.0,
      A: 3.7,
      "B+": 3.3,
      B: 3.0,
      "C+": 2.7,
      C: 2.3,
      D: 2.0,
      F: 0.0,
    };

    for (const semester of semesters) {
      for (const course of semester.courses) {
        const credit = parseFloat(course.credit);
        const grade = gradePoints[course.grade];
        if (!isNaN(credit) && grade !== undefined) {
          totalCredits += credit;
          totalPoints += grade * credit;
        }
      }
    }

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : null;
  };

  const overallCGPA = calculateOverallCGPA();

  return (
    <div className="container">
      <h1 className="text-center mb-4 mt-3">📘 CGPA Calculator</h1>

      <div className="d-flex justify-content-center mb-3">
        <button className="btn btn-success" onClick={addSemester}>
          ➕ Add Semester
        </button>
      </div>

      {semesters.length === 0 && (
        <p className="text-center text-muted">
          No semesters yet — click “Add Semester” to begin.
        </p>
      )}

      {semesters.map((sem) => (
        <SemesterCard
          key={sem.id}
          semId={sem.id}
          courses={sem.courses}
          onUpdate={updateSemester}
          onRemove={removeSemester}
        />
      ))}

      <ResultDisplay overallCGPA={overallCGPA} />
    </div>
  );
}

export default App;