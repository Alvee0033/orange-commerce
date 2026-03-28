import { Injectable, NotFoundException } from '@nestjs/common';

import { InMemoryDatabaseService } from '../../infrastructure/database/in-memory-database.service';
import { AdjustStockDto } from './dto/adjust-stock.dto';

@Injectable()
export class InventoryService {
  constructor(private readonly db: InMemoryDatabaseService) {}

  listStock() {
    return this.db.products.map((product) => ({
      productId: product.id,
      sku: product.sku,
      name: product.name,
      available: product.inventory,
      status: product.status,
    }));
  }

  adjustStock(payload: AdjustStockDto) {
    const product = this.db.products.find((entry) => entry.id === payload.productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    product.inventory += payload.quantity;

    return {
      productId: product.id,
      inventory: product.inventory,
    };
  }
}
