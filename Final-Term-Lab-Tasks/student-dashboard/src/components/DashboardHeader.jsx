import PropTypes from 'prop-types';

function DashboardHeader({ title, tagline }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1>{title}</h1>
        <p className="tagline">{tagline}</p>
      </div>
      <nav className="nav-list">
        <a href="#dashboard">Dashboard</a>
        <a href="#students">Students</a>
        <a href="#courses">Courses</a>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
};

export default DashboardHeader;