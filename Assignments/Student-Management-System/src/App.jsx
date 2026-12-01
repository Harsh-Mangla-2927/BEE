import { useState } from 'react';
import StudentCard from './StudentCard.jsx';
import './App.css';

const INITIAL_STUDENTS = [
  { id: 1, name: 'Rahul', age: 22, course: 'Java' },
  { id: 2, name: 'Priya', age: 21, course: 'React' },
];

const COURSES = ['Java', 'React', 'Python'];

function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('Java');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedAge = String(age).trim();
    const numericAge = Number(trimmedAge);

    if (!trimmedName && !trimmedAge) {
      setError('Please enter both student name and age.');
      return;
    }

    if (!trimmedName) {
      setError('Please enter a valid student name.');
      return;
    }

    if (
      !trimmedAge ||
      !Number.isInteger(numericAge) ||
      numericAge < 1 ||
      numericAge > 120
    ) {
      setError('Please enter a valid age between 1 and 120.');
      return;
    }

    if (!COURSES.includes(course)) {
      setError('Please select a valid course.');
      return;
    }

    setStudents((prevStudents) => {
      const nextId =
        prevStudents.reduce((maxId, student) => Math.max(maxId, student.id), 0) +
        1;
      return [
        ...prevStudents,
        {
          id: nextId,
          name: trimmedName,
          age: numericAge,
          course,
        },
      ];
    });

    setName('');
    setAge('');
    setCourse('Java');
    setError('');
  };

  return (
    <main className="page-wrapper">
      <section className="app-container">
        <header className="app-header">
          <h1 className="app-title">Student Management System</h1>
          <p className="app-subtitle">
            Add student details and display them in the student list below.
          </p>
        </header>

        <section className="form-section" aria-labelledby="add-student-heading">
          <h2 id="add-student-heading" className="section-title">
            Add New Student
          </h2>

          <form className="student-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="student-name" className="sr-only">
                Student Name
              </label>
              <input
                id="student-name"
                type="text"
                className="form-input"
                placeholder="Enter student name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (error) setError('');
                }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="student-age" className="sr-only">
                Age
              </label>
              <input
                id="student-age"
                type="number"
                className="form-input"
                placeholder="Enter age"
                min="1"
                max="120"
                value={age}
                onChange={(event) => {
                  setAge(event.target.value);
                  if (error) setError('');
                }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="student-course" className="sr-only">
                Course
              </label>
              <select
                id="student-course"
                className="form-select"
                value={course}
                onChange={(event) => {
                  setCourse(event.target.value);
                  if (error) setError('');
                }}
              >
                {COURSES.map((courseOption) => (
                  <option key={courseOption} value={courseOption}>
                    {courseOption}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="submit-button">
              Add Student
            </button>
          </form>
        </section>

        <section className="list-section" aria-labelledby="student-list-heading">
          <h2 id="student-list-heading" className="section-title">
            Student List ({students.length})
          </h2>

          <div className="student-list">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                age={student.age}
                course={student.course}
              />
            ))}
          </div>

          <p className="helper-text">
            Try adding a student to see how the list updates dynamically.
          </p>
        </section>
      </section>
    </main>
  );
}

export default App;
