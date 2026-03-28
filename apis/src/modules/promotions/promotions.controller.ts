import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { ValidateCouponDto } from './dto/validate-coupon.dto';
import { PromotionsService } from './promotions.service';

@ApiTags('promotions')
@Controller({ path: 'promotions', version: '1' })
export class PromotionsController {
  constructor(private readonly promotionsService: PromotionsService) {}

  @Get('coupons')
  listCoupons() {
    return this.promotionsService.listCoupons();
  }

  @Post('validate')
  validateCoupon(@Body() payload: ValidateCouponDto) {
    return this.promotionsService.validateCoupon(payload);
  }
}
