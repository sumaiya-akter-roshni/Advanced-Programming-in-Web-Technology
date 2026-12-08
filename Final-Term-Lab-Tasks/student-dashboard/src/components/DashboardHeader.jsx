import { useContext } from 'react';
import PropTypes from 'prop-types';
import { ThemeContext } from '../context/ThemeContext';

function DashboardHeader({ title, tagline, favoriteCount }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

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

      <div className="header-right">
        <span className="favorite-count">♥ Favorites: {favoriteCount}</span>
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number.isRequired,
};

export default DashboardHeader;