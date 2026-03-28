import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { InMemoryDatabaseService } from '../../infrastructure/database/in-memory-database.service';
import { CreatePaymentIntentDto } from './dto/create-payment-intent.dto';

@Injectable()
export class PaymentsService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  list() {
    return this.db.paymentIntents;
  }

  createIntent(payload: CreatePaymentIntentDto) {
    const order = this.db.orders.find((entry) => entry.id === payload.orderId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    const paymentIntent = {
      id: `pay_${randomUUID()}`,
      orderId: payload.orderId,
      userId: payload.userId,
      amount: payload.amount,
      currency: payload.currency,
      provider: 'mock-stripe',
      status: 'authorized' as const,
      clientSecret: `pi_${randomUUID()}`,
      createdAt: new Date().toISOString(),
    };

    order.paymentStatus = 'authorized';
    this.db.paymentIntents.push(paymentIntent);

    return paymentIntent;
  }
}
