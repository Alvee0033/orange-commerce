import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class ValidateCouponDto {
  @ApiProperty()
  @IsString()
  code!: string;

  @ApiProperty()
  @IsNumber()
  orderAmount!: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  userId?: string;
}
