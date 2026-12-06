import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StatBadge';
import { students } from './data/students';

function App() {
  return (
    <div>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and grades in one place"
      />

      <main className="container">
        <div className="summary">
          <StatBadge label="Total Students" value={students.length} />
          <StatBadge label="Semester" value="Fall 2026" />
        </div>

        <div className="student-grid">
          {students.map((student) => (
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
      </main>
    </div>
  );
}

export default App;