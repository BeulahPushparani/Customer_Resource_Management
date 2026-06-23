function StatsCard({
  title,
  value,
  icon,
  color
}) {

  return (

    <div
      className="stats-card"
      style={{
        background: color
      }}
    >

      <div className="stats-top">

        <div>
          <h6>{title}</h6>
          <h2>{value}</h2>
        </div>

        <div className="stats-icon">
          {icon}
        </div>

      </div>

    </div>

  );
}

export default StatsCard;