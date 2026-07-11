import "./Calculator.css";
import { useState, useEffect } from "react";
import Confetti from "react-confetti";

const grades = {
  O: 10,
  "A+": 9,
  A: 8,
  "B+": 7,
  B: 6,
  C: 5,
  F: 0,
};

const createSubject = () => ({
  name: "",
  credits: "",
  grade: "O",
});

function Calculator() {
  const [subjects, setSubjects] = useState(
    Array.from({ length: 6 }, createSubject)
  );

  const [result, setResult] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const resize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  const updateSubjectCount = (count) => {
    count = Number(count);

    if (isNaN(count)) return;

    if (count < 1) count = 1;
    if (count > 15) count = 15;

    setSubjects((prev) => {
      const updated = [...prev];

      while (updated.length < count) {
        updated.push(createSubject());
      }

      while (updated.length > count) {
        updated.pop();
      }

      return updated;
    });
  };

  const handleChange = (index, field, value) => {
    const updated = [...subjects];

    if (field === "credits") {
      if (value < 0) value = 0;
    }

    updated[index][field] = value;

    setSubjects(updated);
  };

  const calculate = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    for (const subject of subjects) {
      if (subject.credits === "") {
        alert("Please enter credits for all subjects.");
        return;
      }

      const credit = Number(subject.credits);

      if (credit < 0) {
        alert("Credits cannot be negative.");
        return;
      }

      totalCredits += credit;
      totalPoints += credit * grades[subject.grade];
    }

    if (totalCredits === 0) {
      alert("Total credits cannot be zero.");
      return;
    }

    const gpa = Number((totalPoints / totalCredits).toFixed(2));

    setResult({
      gpa,
      totalCredits,
      totalPoints,
      totalSubjects: subjects.length,
    });

    if (gpa >= 9) {
      setShowConfetti(true);

      setTimeout(() => {
        setShowConfetti(false);
      }, 5000);
    }
  };

  const reset = () => {
    setSubjects(Array.from({ length: 6 }, createSubject));
    setResult(null);
    setShowConfetti(false);
  };

  return (
    <section className="calculator" id="calculator">

      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={350}
          recycle={false}
        />
      )}

      <h2>Smart GPA Calculator</h2>

      <div className="calculator-card">

        <div className="subject-counter">

          <label>Number of Subjects</label>

          <div className="counter">

            <button
              type="button"
              onClick={() => updateSubjectCount(subjects.length - 1)}
            >
              −
            </button>

            <input
              type="number"
              min="1"
              max="15"
              value={subjects.length}
              onChange={(e) => updateSubjectCount(e.target.value)}
            />

            <button
              type="button"
              onClick={() => updateSubjectCount(subjects.length + 1)}
            >
              +
            </button>

          </div>

        </div>

        <div className="table-header">
          <span>Subject Name</span>
          <span>Credits</span>
          <span>Grade</span>
        </div>

        {subjects.map((subject, index) => (

          <div className="subject-row" key={index}>

            <input
              type="text"
              placeholder={`Subject ${index + 1}`}
              value={subject.name}
              onChange={(e) =>
                handleChange(index, "name", e.target.value)
              }
            />

            <input
              type="number"
              min="0"
              max="10"
              placeholder="Credits"
              value={subject.credits}
              onChange={(e) =>
                handleChange(index, "credits", e.target.value)
              }
            />

            <select
              value={subject.grade}
              onChange={(e) =>
                handleChange(index, "grade", e.target.value)
              }
            >
              <option value="O">O</option>
              <option value="A+">A+</option>
              <option value="A">A</option>
              <option value="B+">B+</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="F">F</option>
            </select>

          </div>

        ))}

        <div className="buttons">

          <button
            type="button"
            className="calculate-btn"
            onClick={calculate}
          >
            Calculate GPA
          </button>

          <button
            type="button"
            className="reset-btn"
            onClick={reset}
          >
            Reset
          </button>

        </div>

      </div>

      {result && (

        <div className="result-card">

          <h2>🎉 GPA Calculated</h2>

          <h1>{result.gpa}</h1>

          <div className="result-info">

            <p>
              <strong>Total Subjects:</strong> {result.totalSubjects}
            </p>

            <p>
              <strong>Total Credits:</strong> {result.totalCredits}
            </p>

            <p>
              <strong>Total Grade Points:</strong> {result.totalPoints}
            </p>

          </div>

        </div>

      )}

    </section>
  );
}

export default Calculator;