import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsObject, IsOptional, IsString } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty()
  @IsString()
  userId!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  couponCode?: string;

  @ApiProperty({
    example: {
      fullName: 'Ava Rahman',
      line1: '123 Main Street',
      city: 'Dhaka',
      state: 'Dhaka',
      postalCode: '1207',
      country: 'BD',
      phone: '+8801000000000',
    },
  })
  @IsObject()
  shippingAddress!: {
    fullName: string;
    line1: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
  };
}
