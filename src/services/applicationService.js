import api from "./api";

export const getApplications = () => {
  return api.get("/jobportal/api/applications/");
};