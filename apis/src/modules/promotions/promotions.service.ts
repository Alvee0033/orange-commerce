import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { InMemoryDatabaseService } from '../../infrastructure/database/in-memory-database.service';
import { ValidateCouponDto } from './dto/validate-coupon.dto';

@Injectable()
export class PromotionsService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  listCoupons() {
    return this.db.coupons;
  }

  validateCoupon(payload: ValidateCouponDto) {
    const coupon = this.db.coupons.find((entry) => entry.code === payload.code);
    if (!coupon) {
      throw new NotFoundException('Coupon not found');
    }

    if (!coupon.isActive) {
      throw new BadRequestException('Coupon is inactive');
    }

    if (payload.orderAmount < coupon.minOrderAmount) {
      throw new BadRequestException('Order amount does not meet coupon minimum');
    }

    const discount =
      coupon.type === 'percentage'
        ? Number(((payload.orderAmount * coupon.value) / 100).toFixed(2))
        : coupon.value;

    return {
      valid: true,
      coupon,
      discount,
    };
  }
}
