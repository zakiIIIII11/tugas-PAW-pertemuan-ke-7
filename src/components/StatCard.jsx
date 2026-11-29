function StatCard({ title, value, subtitle, variant = "primary" }) {
  return (
    <div className={`stat-card stat-${variant}`}>
      <p className="stat-title">{title}</p>
      <h3 className="stat-value">{value}</h3>
      {subtitle && <span className="stat-subtitle">{subtitle}</span>}
    </div>
  );
}

export default StatCard;
