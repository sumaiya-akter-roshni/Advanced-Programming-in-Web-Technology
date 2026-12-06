import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

function StudentCard({ name, id, avatar, gpa, major, credits, courses }) {
  return (
    <div className="student-card">
      <img className="avatar" src={avatar} alt={name} />
      <h3>{name}</h3>
      <p className="small-text">ID: {id}</p>
      <p className="small-text">{major}</p>

      <div className="stats-row">
        <StatBadge label="GPA" value={gpa} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="courses">
        {courses.map((course) => (
          <CourseTag key={course.name} courseName={course.name} color={course.color} />
        ))}
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.array.isRequired,
};

export default StudentCard;