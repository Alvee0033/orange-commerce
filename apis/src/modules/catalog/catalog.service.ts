import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { InMemoryDatabaseService } from '../../infrastructure/database/in-memory-database.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class CatalogService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  listProducts(query: PaginationQueryDto) {
    const search = query.search?.toLowerCase();
    const filtered = this.db.products.filter((product) => {
      if (!search) {
        return true;
      }

      return [product.name, product.sku, product.slug, ...product.tags].some((value) =>
        value.toLowerCase().includes(search),
      );
    });

    const start = (query.page - 1) * query.limit;

    return {
      items: filtered.slice(start, start + query.limit),
      meta: {
        page: query.page,
        limit: query.limit,
        total: filtered.length,
      },
    };
  }

  getProduct(id: string) {
    const product = this.db.products.find((entry) => entry.id === id || entry.slug === id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  createBrand(payload: CreateBrandDto) {
    const brand = { id: `brand_${randomUUID()}`, ...payload };
    this.db.brands.push(brand);
    return brand;
  }

  createCategory(payload: CreateCategoryDto) {
    const category = { id: `cat_${randomUUID()}`, ...payload };
    this.db.categories.push(category);
    return category;
  }

  createProduct(payload: CreateProductDto) {
    const product = {
      id: `prd_${randomUUID()}`,
      createdAt: new Date().toISOString(),
      ...payload,
    };
    this.db.products.push(product);
    return product;
  }

  listBrands() {
    return this.db.brands;
  }

  listCategories() {
    return this.db.categories;
  }
}
