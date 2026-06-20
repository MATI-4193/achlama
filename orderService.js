import { apiService } from "./genericService";

export const orderService = {

  createOrder: (data) =>
    apiService.create("orders", data),

  getActiveOrder: (motherId) =>
    apiService.get(`orders/active/${motherId}`),
  cancelOrder: (orderId) =>
    apiService.put(`orders/${orderId}/cancel`),
  getActiveOrders: () =>
    apiService.get("orders/active")
};