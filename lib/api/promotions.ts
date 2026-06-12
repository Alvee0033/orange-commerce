import { apiRequest } from './client';
import { Offer } from './types';

export function getOffers() {
  return apiRequest<Offer[]>('/api/v1/promotions/coupons');
}
