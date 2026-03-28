import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { CatalogService } from './catalog.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CreateProductDto } from './dto/create-product.dto';

@ApiTags('catalog')
@Controller({ path: 'catalog', version: '1' })
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get('brands')
  getBrands() {
    return this.catalogService.listBrands();
  }

  @Post('brands')
  createBrand(@Body() payload: CreateBrandDto) {
    return this.catalogService.createBrand(payload);
  }

  @Get('categories')
  getCategories() {
    return this.catalogService.listCategories();
  }

  @Post('categories')
  createCategory(@Body() payload: CreateCategoryDto) {
    return this.catalogService.createCategory(payload);
  }

  @Get('products')
  listProducts(@Query() query: PaginationQueryDto) {
    return this.catalogService.listProducts(query);
  }

  @Post('products')
  createProduct(@Body() payload: CreateProductDto) {
    return this.catalogService.createProduct(payload);
  }

  @Get('products/:id')
  getProduct(@Param('id') id: string) {
    return this.catalogService.getProduct(id);
  }
}
