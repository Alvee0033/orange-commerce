import { Body, Controller, Get, Patch } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { AdjustStockDto } from './dto/adjust-stock.dto';
import { InventoryService } from './inventory.service';

@ApiTags('inventory')
@Controller({ path: 'inventory', version: '1' })
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  listStock() {
    return this.inventoryService.listStock();
  }

  @Patch()
  adjustStock(@Body() payload: AdjustStockDto) {
    return this.inventoryService.adjustStock(payload);
  }
}
