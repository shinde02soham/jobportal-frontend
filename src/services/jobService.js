import api from "./api";

export const getJobs = () => {
  return api.get("/jobportal/api/jobs/");
};