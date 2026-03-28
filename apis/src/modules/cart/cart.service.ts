import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { InMemoryDatabaseService } from '../../infrastructure/database/in-memory-database.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@Injectable()
export class CartService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  getCart(userId: string) {
    return this.ensureCart(userId);
  }

  addItem(payload: AddCartItemDto) {
    const product = this.db.products.find((entry) => entry.id === payload.productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (product.inventory < payload.quantity) {
      throw new BadRequestException('Insufficient inventory');
    }

    const cart = this.ensureCart(payload.userId);
    const existingItem = cart.items.find((item) => item.productId === payload.productId);

    if (existingItem) {
      existingItem.quantity += payload.quantity;
    } else {
      cart.items.push({
        productId: payload.productId,
        quantity: payload.quantity,
        unitPrice: product.price,
      });
    }

    cart.updatedAt = new Date().toISOString();
    return cart;
  }

  updateItem(payload: UpdateCartItemDto) {
    const cart = this.ensureCart(payload.userId);
    const item = cart.items.find((entry) => entry.productId === payload.productId);
    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    item.quantity = payload.quantity;
    cart.updatedAt = new Date().toISOString();
    return cart;
  }

  removeItem(userId: string, productId: string) {
    const cart = this.ensureCart(userId);
    cart.items = cart.items.filter((item) => item.productId !== productId);
    cart.updatedAt = new Date().toISOString();
    return cart;
  }

  clear(userId: string) {
    const cart = this.ensureCart(userId);
    cart.items = [];
    cart.updatedAt = new Date().toISOString();
    return cart;
  }

  private ensureCart(userId: string) {
    let cart = this.db.carts.find((entry) => entry.userId === userId);
    if (!cart) {
      cart = {
        id: `cart_${randomUUID()}`,
        userId,
        items: [],
        updatedAt: new Date().toISOString(),
      };
      this.db.carts.push(cart);
    }

    return cart;
  }
}
