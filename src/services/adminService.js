import api from "./api";

export const getAdmin = () => {
  return api.get("/jobportal/api/admin/");
};