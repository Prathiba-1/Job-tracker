export default function JobCard({ job }) {
  return (
    <div style={{
      background: "white",
      padding: "10px",
      marginBottom: "8px",
      borderRadius: "8px"
    }}>
      <h4>{job.company}</h4>
      <p>{job.role}</p>
    </div>
  );
}