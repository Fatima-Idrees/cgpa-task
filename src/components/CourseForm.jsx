import React, { useState } from "react";

function CourseForm({ onAdd }) {
  const [name, setName] = useState("");
  const [credit, setCredit] = useState("");
  const [grade, setGrade] = useState("");

  const handleAdd = () => {
    if (!name || !credit || !grade) {
      alert("Please fill all fields.");
      return;
    }
    onAdd({ name, credit, grade });
    setName("");
    setCredit("");
    setGrade("");
  };

  return (
    <div className="card p-3 shadow-sm">
      <div className="row g-2">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Course Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Credit Hours"
            value={credit}
            onChange={(e) => setCredit(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          >
            <option value="">Select Grade</option>
            <option>A+</option>
            <option>A</option>
            <option>B+</option>
            <option>B</option>
            <option>C+</option>
            <option>C</option>
            <option>D</option>
            <option>F</option>
          </select>
        </div>
        <div className="col-md-2">
          <button className="btn btn-success w-100" onClick={handleAdd}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseForm;