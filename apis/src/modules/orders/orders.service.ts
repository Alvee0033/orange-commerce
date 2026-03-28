import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { InMemoryDatabaseService } from '../../infrastructure/database/in-memory-database.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  findAll(userId?: string) {
    return userId ? this.db.orders.filter((order) => order.userId === userId) : this.db.orders;
  }

  findOne(id: string) {
    const order = this.db.orders.find((entry) => entry.id === id || entry.orderNumber === id);
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  create(payload: CreateOrderDto) {
    const cart = this.db.carts.find((entry) => entry.userId === payload.userId);
    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    const subtotal = Number(
      cart.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0).toFixed(2),
    );
    const coupon = payload.couponCode
      ? this.db.coupons.find((entry) => entry.code === payload.couponCode && entry.isActive)
      : undefined;
    const discount = coupon
      ? coupon.type === 'percentage'
        ? Number(((subtotal * coupon.value) / 100).toFixed(2))
        : coupon.value
      : 0;
    const shippingFee = subtotal >= 500 ? 0 : 20;
    const total = Number((subtotal - discount + shippingFee).toFixed(2));

    for (const item of cart.items) {
      const product = this.db.products.find((entry) => entry.id === item.productId);
      if (!product || product.inventory < item.quantity) {
        throw new BadRequestException(`Inventory unavailable for product ${item.productId}`);
      }
      product.inventory -= item.quantity;
    }

    const order = {
      id: `ord_${randomUUID()}`,
      orderNumber: `OC-${Date.now()}`,
      userId: payload.userId,
      items: [...cart.items],
      subtotal,
      discount,
      shippingFee,
      total,
      status: 'confirmed' as const,
      paymentStatus: 'pending' as const,
      shipmentStatus: 'pending' as const,
      couponCode: payload.couponCode,
      shippingAddress: payload.shippingAddress,
      createdAt: new Date().toISOString(),
    };

    this.db.orders.push(order);
    cart.items = [];
    cart.updatedAt = new Date().toISOString();

    return order;
  }
}
