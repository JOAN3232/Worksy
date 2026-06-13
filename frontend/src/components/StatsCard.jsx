const StatsCard = ({ label, value, detail, tone = "default" }) => {
  return (
    <article className={`stat-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      {detail && <small>{detail}</small>}
    </article>
  );
};

export default StatsCard;
