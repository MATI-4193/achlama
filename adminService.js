import { apiService } from "./genericService";

export const adminService = {

  // 👥 Users
  getAllUsers: () =>
    apiService.get("admin/users"),

  updateUser: (id, data) =>
    apiService.put(`admin/users/${id}`, data),

    createUser: (data) =>
    apiService.create("admin/users", data),

  // 🏠 Rooms
  getRooms: () =>
    apiService.get("admin/rooms"),

  addRoom: (data) =>
    apiService.create("admin/rooms", data),

  updateRoomStatus: (id, data) =>
    apiService.put(`admin/rooms/${id}/status`, data),

    // updateRoomProgram: (id, program_id) =>
    // apiService.put(`admin/rooms/${id}/program`, { program_id }),
    getActiveOrders: () =>
    apiService.get("admin/orders/active"),
  
  getHistoryOrders: () =>
    apiService.get("admin/orders/history"),
  // 💊 Treatments
  getTreatments: () =>
    apiService.get("admin/treatments"),

  addTreatment: (data) =>
    apiService.create("admin/treatments", data),

  updateTreatment: (id, data) =>
    apiService.put(`admin/treatments/${id}`, data),
};