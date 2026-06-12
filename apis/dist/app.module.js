"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const env_validation_1 = require("./config/env.validation");
const database_module_1 = require("./infrastructure/database/database.module");
const auth_module_1 = require("./modules/auth/auth.module");
const cart_module_1 = require("./modules/cart/cart.module");
const catalog_module_1 = require("./modules/catalog/catalog.module");
const content_module_1 = require("./modules/content/content.module");
const health_module_1 = require("./modules/health/health.module");
const inventory_module_1 = require("./modules/inventory/inventory.module");
const orders_module_1 = require("./modules/orders/orders.module");
const payments_module_1 = require("./modules/payments/payments.module");
const promotions_module_1 = require("./modules/promotions/promotions.module");
const shipping_module_1 = require("./modules/shipping/shipping.module");
const users_module_1 = require("./modules/users/users.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                validate: env_validation_1.validateEnv,
            }),
            database_module_1.DatabaseModule,
            health_module_1.HealthModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            catalog_module_1.CatalogModule,
            content_module_1.ContentModule,
            inventory_module_1.InventoryModule,
            cart_module_1.CartModule,
            promotions_module_1.PromotionsModule,
            orders_module_1.OrdersModule,
            payments_module_1.PaymentsModule,
            shipping_module_1.ShippingModule,
        ],
    })
], AppModule);
