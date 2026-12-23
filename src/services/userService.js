import api from "./api";

export const getProfile = () => {
  return api.get("/jobportal/api/users/me/");
};

export const updateProfile = (data) => {
  return api.put("/jobportal/api/users/me/", data);
};