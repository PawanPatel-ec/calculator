function JobCard({ company, role, location, salary }) {
  return (
    <div className="card">
      <h2>{company}</h2>

      <p>
        <strong>Role:</strong> {role}
      </p>

      <p>
        <strong>Location:</strong> {location}
      </p>

      <p>
        <strong>Salary:</strong> {salary}
      </p>

      <button>Apply Now</button>
    </div>
  );
}

export default JobCard;