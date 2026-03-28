import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { InMemoryDatabaseService } from '../../infrastructure/database/in-memory-database.service';
import { CreateShipmentDto } from './dto/create-shipment.dto';

@Injectable()
export class ShippingService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  getRates(orderValue = 0) {
    return [
      { service: 'standard', carrier: 'DHL', amount: orderValue >= 500 ? 0 : 20, etaDays: 5 },
      { service: 'express', carrier: 'FedEx', amount: 45, etaDays: 2 },
    ];
  }

  createShipment(payload: CreateShipmentDto) {
    const order = this.db.orders.find((entry) => entry.id === payload.orderId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    const shipment = {
      id: `shp_${randomUUID()}`,
      orderId: payload.orderId,
      carrier: payload.carrier,
      trackingNumber: `TRK-${Math.floor(Math.random() * 1_000_000_000)}`,
      status: 'label_created' as const,
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      address: order.shippingAddress,
    };

    order.shipmentStatus = 'label_created';
    order.status = 'packed';
    this.db.shipments.push(shipment);

    return shipment;
  }

  trackShipment(trackingNumber: string) {
    const shipment = this.db.shipments.find((entry) => entry.trackingNumber === trackingNumber);
    if (!shipment) {
      throw new NotFoundException('Shipment not found');
    }

    return shipment;
  }
}
