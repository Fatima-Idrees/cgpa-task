import React from "react";

function ResultDisplay({ overallCGPA }) {
  return (
    <div className="mt-4">
      {overallCGPA ? (
        <div className="alert alert-success text-center">
          <h5>Your Overall CGPA: {overallCGPA}</h5>
        </div>
      ) : (
        <p className="text-center text-muted">No CGPA calculated yet.</p>
      )}
    </div>
  );
}

export default ResultDisplay;