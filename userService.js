import { apiService } from "../service/genericService";

export const userService = {
  login: (id_number, password) =>
  apiService.create("users/login", { id_number, password }),

register: (data) =>
  apiService.create("users/register", data),

  getById: (id) => {
    return apiService.getById("users", id);
  },

  getAll: () => {
    return apiService.getAll("users");
  },
};