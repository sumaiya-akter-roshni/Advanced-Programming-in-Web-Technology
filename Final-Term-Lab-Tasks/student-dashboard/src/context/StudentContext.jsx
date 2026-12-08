import { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { students as studentData } from '../data/students';

export const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem('students');
      setStudents(saved ? JSON.parse(saved) : studentData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    if (!loading) {
      localStorage.setItem('students', JSON.stringify(students));
    }
  }, [students, loading]);

  function addStudent(student) {
    setStudents([...students, student]);
  }

  function removeStudent(id) {
    setStudents(students.filter((student) => student.id !== id));
    setFavorites(favorites.filter((favId) => favId !== id));
  }

  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  const text = query.toLowerCase();
  const visibleStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(text) ||
      student.major.toLowerCase().includes(text)
  );

  if (sortBy === 'name') {
    visibleStudents.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'gpa') {
    visibleStudents.sort((a, b) => b.gpa - a.gpa);
  }

  return (
    <StudentContext.Provider
      value={{
        students,
        visibleStudents,
        loading,
        query,
        setQuery,
        sortBy,
        setSortBy,
        favorites,
        toggleFavorite,
        addStudent,
        removeStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};