import { apiRequest } from './client';
import { ShipmentTrackResult } from './types';

export function trackShipment(trackingNumber: string) {
  return apiRequest<ShipmentTrackResult>(
    `/api/v1/shipping/track?trackingNumber=${encodeURIComponent(trackingNumber)}`,
  );
}
