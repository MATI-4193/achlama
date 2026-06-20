import { apiService } from "./genericService";

export const motherService = {

  getDashboard: (id) =>
    apiService.get(`mothers/${id}/dashboard`),

  getSchedule: (id) =>
    apiService.get(`mothers/${id}/schedule`),

  getAllMothers: () =>
    apiService.get("mothers/all"),

  addFeeding: (data) =>
    apiService.create("feeding", data),

    updateBaby: (id, data) =>
  apiService.put(`mothers/baby/${id}`, data),

  addMotherTask: (motherId, data) =>
    apiService.create(`mothers/${motherId}/task`, data),

  updateTaskStatus: (id, data) =>
    apiService.put(`mothers/task/${id}`, data),

  updateTreatmentStatus: (id, data) =>
    apiService.put(`mothers/${id}/status`, data),
    getTreatments: () =>
    apiService.get("admin/treatments"),
};