import "./SearchSection.css"

const SearchSection = ({
                         value,
                         onChange,
                         onSubmit,
                         onUseLocation,
                         inputRef,
                         isLoading
                       }) => {
  const handleKeyDown = event => {
    if (event.key === "Enter") onSubmit();
  }

  return (
    <div className="search-section">
      <div className="input-wrapper">
        <span className="material-symbols-rounded">search</span>
        <input
          ref={inputRef}
          type="search"
          placeholder="Enter a city name"
          className="search-input"
          value={value}
          onChange={event => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
        />
      </div>
      <button
        className="location-button"
        type="button"
        onClick={onUseLocation}
        disabled={isLoading}
      >
        <span className="material-symbols-rounded">my_location</span>
        <span className="btn-label">Use my location</span>
      </button>
    </div>
  )
}

export default SearchSection