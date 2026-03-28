import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString } from 'class-validator';

export class AdjustStockDto {
  @ApiProperty()
  @IsString()
  productId!: string;

  @ApiProperty({ description: 'Positive to add stock, negative to reduce stock' })
  @IsInt()
  quantity!: number;
}
