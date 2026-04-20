import axiosInstance from "@/lib/axiosInstance";
import type { ApiResponse, Order, OrderListItem, OrderSearchParams } from "@/types";

// ============================================================
// Raw API calls for Orders (datasource layer)
// ============================================================

export async function fetchOrders(
  params: OrderSearchParams
): Promise<ApiResponse<OrderListItem[]>> {
  const res = await axiosInstance.get<ApiResponse<OrderListItem[]>>("/orders", { params });
  return res.data;
}

export async function fetchOrderById(orderId: string): Promise<ApiResponse<Order>> {
  const res = await axiosInstance.get<ApiResponse<Order>>(`/orders/${orderId}`);
  return res.data;
}

export async function reorderById(orderId: string): Promise<ApiResponse<{ newOrderId: string }>> {
  const res = await axiosInstance.post<ApiResponse<{ newOrderId: string }>>(
    `/orders/${orderId}/reorder`
  );
  return res.data;
}

export async function fetchInvoiceUrl(orderId: string): Promise<ApiResponse<{ url: string }>> {
  const res = await axiosInstance.get<ApiResponse<{ url: string }>>(
    `/orders/${orderId}/invoice`
  );
  return res.data;
}
