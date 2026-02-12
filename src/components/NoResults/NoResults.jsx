import './NoResults.css'
import noresult from '../../icons/no-result.svg'

const NoResults = () => {
  return (
    <div className="no-results">
      <img
        src={noresult}
        alt="No results found"
        className="icon"
      />
      <h3 className="title">Something went wrong</h3>
      <p className="message">
        We are unable to retrieve the weather details. Check the city name and try again.
      </p>
    </div>
  )
}

export default NoResults