import "./Header.css"

const Header = ({subtitle, onAutoUpdate, autoLabel, isAutoUpdating}) => {
  return (
    <header className="hero">
      <div>
        <p className="eyebrow">Live weather, one search away</p>
        <h1>SkyPulse</h1>
        <p className="subtitle">{subtitle}</p>
      </div>
      <button
        type="button"
        className={`pill auto-update-button${isAutoUpdating ? " is-loading" : ""}`}
        onClick={onAutoUpdate}
      >
        <span className="material-symbols-rounded">autorenew</span>
        <span className="pill-text">{autoLabel}</span>
      </button>
    </header>
  )
}

export default Header