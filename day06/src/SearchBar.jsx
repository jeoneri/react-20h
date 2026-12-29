const SearchBar = ({ keyword, onKeywordChange }) => {
    return (
        <input value={keyword} onChange={(e) => onKeywordChange(e.target.value)}/>
    );
};

export default SearchBar;