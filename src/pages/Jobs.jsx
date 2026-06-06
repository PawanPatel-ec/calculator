import JobCard from "../components/JobCard";

function Jobs() {
  const jobs = [
    {
      company: "TCS",
      role: "Frontend Developer",
      location: "Bangalore",
      salary: "4.5 LPA",
    },
    {
      company: "Infosys",
      role: "React Developer",
      location: "Pune",
      salary: "5 LPA",
    },
    {
      company: "Wipro",
      role: "Software Engineer",
      location: "Hyderabad",
      salary: "6 LPA",
    },
    {
      company: "HCL",
      role: "Full Stack Developer",
      location: "Noida",
      salary: "7 LPA",
    },
  ];

  return (
    <div className="container">
      <h1>Available Jobs</h1>

      {jobs.map((job, index) => (
        <JobCard
          key={index}
          company={job.company}
          role={job.role}
          location={job.location}
          salary={job.salary}
        />
      ))}
    </div>
  );
}

export default Jobs;