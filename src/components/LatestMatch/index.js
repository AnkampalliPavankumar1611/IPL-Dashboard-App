import './index.css'

const LatestMatch = props => {
  const {latestMatch} = props
  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatch

  return (
    <div className="latest-match-card">
      <div className="match-info">
        <p>{competingTeam}</p>
        <p>{date}</p>
        <p>{venue}</p>
        <p>{result}</p>
        <p>{umpires}</p>
      </div>
      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="match-logo"
      />
      <div className="extra-info">
        <p className="innings-details">{firstInnings}</p>
        <p className="innings-details">{secondInnings}</p>
        <p className="innings-details">{manOfTheMatch}</p>
      </div>
    </div>
  )
}

export default LatestMatch
