import { useState, useEffect } from "react";
import KanbanBoard from "./components/KanbanBoard";
import Dashboard from "./components/Dashboard";
import { getJobs, saveJobs } from "./utils/storage";

export default function App() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    setJobs(getJobs());
  }, []);

  useEffect(() => {
    saveJobs(jobs);
  }, [jobs]);

  const addJob = () => {
    const company = prompt("Company name");
    const role = prompt("Role");

    const newJob = {
      id: Date.now().toString(),
      company,
      role,
      status: "Saved"
    };

    setJobs([...jobs, newJob]);
  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>Job Tracker</h1>

      <button onClick={addJob}>Add Job</button>

      <Dashboard jobs={jobs} />

      <KanbanBoard jobs={jobs} setJobs={setJobs} />

    </div>
  );
}