import './index.css'

const MatchCard = props => {
  const {matchData} = props
  const {competingTeam, competingTeamLogo, result, matchStatus} = matchData
  const statusClassName = matchStatus === 'Won' ? 'status-won' : 'status-lost'

  return (
    <li className="match-card">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="match-card-logo"
      />
      <p className="team">{competingTeam}</p>
      <p className="result">{result}</p>
      <p className={`status ${statusClassName}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
