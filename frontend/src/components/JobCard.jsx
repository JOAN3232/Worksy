const JobCard = ({ job }) => {
  return (
    <article className="job-card">
      <div className="job-card-top">
        <span className="category-badge">{job.category}</span>
        <span className={`status-pill ${job.statusTone || ""}`}>{job.status}</span>
      </div>

      <div>
        <h3>{job.title}</h3>
        <p>{job.description}</p>
      </div>

      <div className="job-meta">
        <span>{job.location}</span>
        <strong>{job.budget}</strong>
      </div>

      <button className="primary-button" type="button">
        {job.action || "View booking"}
      </button>
    </article>
  );
};

export default JobCard;
