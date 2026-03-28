import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsIn, IsNumber, IsString } from 'class-validator';

export class CreateProductDto {
  @ApiProperty()
  @IsString()
  name!: string;

  @ApiProperty()
  @IsString()
  slug!: string;

  @ApiProperty()
  @IsString()
  sku!: string;

  @ApiProperty()
  @IsString()
  description!: string;

  @ApiProperty()
  @IsNumber()
  price!: number;

  @ApiProperty({ default: 'USD' })
  @IsString()
  currency!: string;

  @ApiProperty({ enum: ['draft', 'active', 'archived'] })
  @IsIn(['draft', 'active', 'archived'])
  status!: 'draft' | 'active' | 'archived';

  @ApiProperty()
  @IsString()
  brandId!: string;

  @ApiProperty()
  @IsString()
  categoryId!: string;

  @ApiProperty({ type: [String] })
  @IsArray()
  tags!: string[];

  @ApiProperty()
  @IsNumber()
  inventory!: number;
}
