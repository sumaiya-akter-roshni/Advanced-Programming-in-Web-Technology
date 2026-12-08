import PropTypes from 'prop-types';

function SearchBar({ query, onQueryChange }) {
  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Search by name or major..."
      value={query}
      onChange={(event) => onQueryChange(event.target.value)}
    />
  );
}

SearchBar.propTypes = {
  query: PropTypes.string.isRequired,
  onQueryChange: PropTypes.func.isRequired,
};

export default SearchBar;