import { apiRequest } from './client';
import { OrderDetail } from './types';

export function getOrderById(id: string) {
  return apiRequest<OrderDetail>(`/api/v1/orders/${id}`);
}
