import { Injectable } from '@nestjs/common';

import {
  Brand,
  Cart,
  Category,
  Coupon,
  Order,
  PaymentIntent,
  Product,
  Shipment,
  User,
} from './database.types';
import {
  seededBrands,
  seededCategories,
  seededCoupons,
  seededProducts,
  seededUsers,
} from './seed-data';

@Injectable()
export class InMemoryDatabaseService {
  users: User[] = [...seededUsers];
  brands: Brand[] = [...seededBrands];
  categories: Category[] = [...seededCategories];
  products: Product[] = [...seededProducts];
  carts: Cart[] = [];
  orders: Order[] = [];
  paymentIntents: PaymentIntent[] = [];
  shipments: Shipment[] = [];
  coupons: Coupon[] = [...seededCoupons];
}
