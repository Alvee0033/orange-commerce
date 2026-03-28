import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { CartService } from './cart.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

@ApiTags('cart')
@Controller({ path: 'cart', version: '1' })
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Query('userId') userId: string) {
    return this.cartService.getCart(userId);
  }

  @Post('items')
  addItem(@Body() payload: AddCartItemDto) {
    return this.cartService.addItem(payload);
  }

  @Patch('items')
  updateItem(@Body() payload: UpdateCartItemDto) {
    return this.cartService.updateItem(payload);
  }

  @Delete('items/:productId')
  removeItem(@Query('userId') userId: string, @Param('productId') productId: string) {
    return this.cartService.removeItem(userId, productId);
  }

  @Delete()
  clear(@Query('userId') userId: string) {
    return this.cartService.clear(userId);
  }
}
