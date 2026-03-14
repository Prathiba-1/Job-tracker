export default function Dashboard({ jobs }) {

  const total = jobs.length;
  const interviews = jobs.filter(j => j.status === "Interview").length;
  const offers = jobs.filter(j => j.status === "Offer").length;

  const rate = total ? ((offers / total) * 100).toFixed(1) : 0;

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>Analytics</h2>

      <p>Total Applications: {total}</p>
      <p>Interviews: {interviews}</p>
      <p>Offers: {offers}</p>
      <p>Offer Rate: {rate}%</p>

    </div>
  );
}