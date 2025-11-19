import React, { useState } from "react";
import CourseForm from "./CourseForm";

function SemesterCard({ semId, courses, onUpdate, onRemove }) {
  const [localCourses, setLocalCourses] = useState(courses);
  const [semResult, setSemResult] = useState(null);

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

  const addCourse = (course) => {
    const updated = [...localCourses, course];
    setLocalCourses(updated);
    onUpdate(semId, updated);
  };

  const removeCourse = (index) => {
    const updated = localCourses.filter((_, i) => i !== index);
    setLocalCourses(updated);
    onUpdate(semId, updated);
  };

  const calculateCGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    for (const course of localCourses) {
      const credit = parseFloat(course.credit);
      const grade = gradePoints[course.grade];
      if (isNaN(credit) || credit <= 0 || grade === undefined) return;

      totalCredits += credit;
      totalPoints += grade * credit;
    }

    if (totalCredits > 0) {
      const cgpa = totalPoints / totalCredits;
      setSemResult({
        totalCredits,
        totalPoints: totalPoints.toFixed(2),
        cgpa: cgpa.toFixed(2),
      });
    }
  };

  return (
    <div className="card p-3 mb-4 shadow-sm">
      <div className="d-flex justify-content-between align-items-center">
        <h5>Semester {semId}</h5>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemove(semId)}
        >
          Remove Semester
        </button>
      </div>

      <CourseForm onAdd={addCourse} />

      {localCourses.length > 0 && (
        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Course</th>
              <th>Credit Hours</th>
              <th>Grade</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {localCourses.map((c, index) => (
              <tr key={index}>
                <td>{c.name}</td>
                <td>{c.credit}</td>
                <td>{c.grade}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeCourse(index)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="mt-2">
        <button className="btn btn-primary btn-sm" onClick={calculateCGPA}>
          Calculate Semester CGPA
        </button>
      </div>

      {semResult && (
        <div className="mt-3 alert alert-info">
          <strong>Semester {semId} CGPA:</strong> {semResult.cgpa}
        </div>
      )}
    </div>
  );
}

export default SemesterCard;