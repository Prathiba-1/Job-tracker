const KEY = "jobs";

export const getJobs = () => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveJobs = (jobs) => {
  localStorage.setItem(KEY, JSON.stringify(jobs));
};