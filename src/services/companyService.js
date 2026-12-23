import api from "./api";

export const getCompany = () => {
  return api.get("/jobportal/api/company/");
};