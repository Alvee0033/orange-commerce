import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { CreateShipmentDto } from './dto/create-shipment.dto';
import { ShippingService } from './shipping.service';

@ApiTags('shipping')
@Controller({ path: 'shipping', version: '1' })
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get('rates')
  getRates(@Query('orderValue') orderValue?: string) {
    return this.shippingService.getRates(Number(orderValue ?? 0));
  }

  @Get('track')
  track(@Query('trackingNumber') trackingNumber: string) {
    return this.shippingService.trackShipment(trackingNumber);
  }

  @Post('shipments')
  createShipment(@Body() payload: CreateShipmentDto) {
    return this.shippingService.createShipment(payload);
  }
}
