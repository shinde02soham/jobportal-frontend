import api from "./api";

export const login = (data) => {
  return api.post("/jobportal/api/auth/login/", data);
};

export const register = (data) => {
  return api.post("/jobportal/api/auth/register/", data);
};