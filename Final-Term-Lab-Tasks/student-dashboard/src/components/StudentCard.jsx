import { useContext } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from '../context/StudentContext';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

function StudentCard({ name, id, avatar, gpa, major, credits, courses }) {
  const { favorites, toggleFavorite, removeStudent } = useContext(StudentContext);
  const isFavorite = favorites.includes(id);

  return (
    <div className="student-card">
      <img className="avatar" src={avatar} alt={name} />
      <h3>{name}</h3>
      <p className="small-text">{major}</p>
      <p className="small-text">ID: {id}</p>

      <div className="stats-row">
        <StatBadge label="GPA" value={gpa} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="courses">
        {courses.map((course) => (
          <CourseTag key={course.name} courseName={course.name} color={course.color} />
        ))}
      </div>

      <div className="card-buttons">
        <button
          className={isFavorite ? 'favorite-btn active' : 'favorite-btn'}
          onClick={() => toggleFavorite(id)}
        >
          {isFavorite ? '♥ Favorited' : '♡ Favorite'}
        </button>
        <button className="remove-btn" onClick={() => removeStudent(id)}>
          Remove
        </button>
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.array.isRequired,
};

export default StudentCard;