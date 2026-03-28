import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateShipmentDto {
  @ApiProperty()
  @IsString()
  orderId!: string;

  @ApiProperty({ default: 'DHL' })
  @IsString()
  carrier!: string;
}
