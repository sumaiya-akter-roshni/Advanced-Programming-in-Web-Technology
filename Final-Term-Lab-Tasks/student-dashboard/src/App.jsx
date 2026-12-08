import { useContext, useEffect, useState } from 'react';
import { ThemeContext } from './context/ThemeContext';
import { StudentContext } from './context/StudentContext';
import DashboardHeader from './components/DashboardHeader';
import StatBadge from './components/StatBadge';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import StudentCard from './components/StudentCard';
import AddStudentForm from './components/AddStudentForm';

function App() {
  const { theme } = useContext(ThemeContext);
  const { students, visibleStudents, loading, favorites } = useContext(StudentContext);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    document.title = `Dashboard — ${visibleStudents.length} Students`;
  }, [visibleStudents.length]);

  let averageGpa = '0.00';
  if (students.length > 0) {
    const totalGpa = students.reduce((sum, student) => sum + student.gpa, 0);
    averageGpa = (totalGpa / students.length).toFixed(2);
  }

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <DashboardHeader
          title="Student Dashboard"
          tagline="Advanced Web Technology · Final Term Lab"
          favoriteCount={favorites.length}
        />

        <h2 className="welcome">Welcome back, Your Name</h2>

        <div className="summary">
          <StatBadge label="Total Students" value={students.length} />
          <StatBadge label="Average GPA" value={averageGpa} />
          <StatBadge label="Favorites" value={favorites.length} />
          <StatBadge label="Semester" value="Fall 2026" />
        </div>

        <div className="section-head">
          <h2>Students ({visibleStudents.length})</h2>
          <button className="add-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Close Form' : '+ Add Student'}
          </button>
        </div>

        {showForm && <AddStudentForm />}

        <div className="toolbar">
          <SearchBar />
          <SortControls />
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading students...</p>
          </div>
        ) : (
          <div className="student-grid">
            {visibleStudents.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                id={student.id}
                avatar={student.avatar}
                gpa={student.gpa}
                major={student.major}
                credits={student.credits}
                courses={student.courses}
              />
            ))}
          </div>
        )}

        {!loading && visibleStudents.length === 0 && (
          <p className="no-results">No students found.</p>
        )}

        <footer className="footer">Made by Your Name · AIUB</footer>
      </div>
    </div>
  );
}

export default App;